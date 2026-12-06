import React, { useEffect, useRef, useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotionPreference";

const vertexSource = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const fragmentSource = `
precision mediump float;
uniform vec2 uSize;
uniform float uTime;

void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float depth = 1.0 - uv.y;
  float time = uTime * 0.13;
  vec2 beam = vec2(
    (uv.x - 0.50 - 0.055 * sin(time * 0.65)) * uSize.x / uSize.y,
    depth + 0.24
  );
  float angle = atan(beam.x, beam.y);
  float wavering = angle + 0.014 * sin(time + angle * 6.0);
  float broad = pow(max(0.0, cos(wavering * 15.0 + sin(wavering * 4.0))), 2.6);
  float narrow = pow(max(0.0, cos(wavering * 32.0 - time * 0.38)), 5.0);
  float wash = exp(-1.4 * beam.x * beam.x);
  float fade = 1.0 - smoothstep(0.04, 0.98, depth);
  float coverage = wash * fade * (0.18 + 0.38 * broad + 0.22 * narrow);
  vec3 lavender = vec3(0.53, 0.64, 0.96);
  vec3 blue = vec3(0.32, 0.72, 0.92);
  float tint = 0.5 + 0.5 * sin(angle * 4.6 + time * 0.45);
  gl_FragColor = vec4(mix(lavender, blue, tint), coverage);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  gl.deleteShader(shader);
  return null;
}

function createRenderer(gl) {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const dispose = () => {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.deleteProgram(program);
    gl.deleteBuffer(buffer);
  };

  if (!vertex || !fragment || !program || !buffer) {
    dispose();
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose();
    return null;
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, "uSize");
  const time = gl.getUniformLocation(program, "uTime");

  return {
    draw(width, height, seconds) {
      gl.viewport(0, 0, width, height);
      gl.uniform2f(size, width, height);
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose,
  };
}

export default function LightRays() {
  const reduced = useReducedMotion();
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (reduced || !canvas || !window.WebGLRenderingContext || !window.IntersectionObserver || !window.ResizeObserver) return undefined;

    let gl;
    try {
      gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
    } catch {
      return undefined;
    }
    if (!gl) return undefined;

    let renderer;
    let frame = 0;
    let visible = true;
    let last = 0;
    let elapsed = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    const draw = (now) => {
      frame = 0;
      if (!renderer || !visible || document.hidden) return;
      if (!last || now - last >= 28) {
        elapsed += last ? Math.min(now - last, 70) / 1000 : 0;
        last = now;
        renderer.draw(canvas.width, canvas.height, elapsed);
      }
      frame = requestAnimationFrame(draw);
    };

    const sync = () => {
      if (renderer && visible && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(draw);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    };

    const initialize = () => {
      renderer = createRenderer(gl);
      if (!renderer) return;
      resize();
      renderer.draw(canvas.width, canvas.height, elapsed);
      setReady(true);
      sync();
    };

    const lose = (event) => {
      event.preventDefault();
      renderer = null;
      setReady(false);
      sync();
    };

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const dimensions = new ResizeObserver(resize);
    intersection.observe(canvas);
    dimensions.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    canvas.addEventListener("webglcontextlost", lose);
    canvas.addEventListener("webglcontextrestored", initialize);
    initialize();

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      dimensions.disconnect();
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", lose);
      canvas.removeEventListener("webglcontextrestored", initialize);
      renderer?.dispose();
    };
  }, [reduced]);

  return (
    <div className="light-rays" aria-hidden="true">
      {!reduced && <canvas ref={canvasRef} className={ready ? "is-ready" : undefined} />}
    </div>
  );
}
