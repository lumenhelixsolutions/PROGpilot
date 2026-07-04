"use client"

import { useEffect, useRef, useState } from "react"

export default function TronBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const [mounted, setMounted] = useState(false)
  let time = 0 // Declare the time variable here

  useEffect(() => {
    setMounted(true)
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Animation variables
    const gridSize = 50
    const cubes: Array<{
      x: number
      y: number
      z: number
      rotX: number
      rotY: number
      rotZ: number
    }> = []

    // Create floating cubes
    for (let i = 0; i < 8; i++) {
      cubes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 200 + 100,
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
      })
    }

    const animate = () => {
      time += 0.01

      // Clear canvas
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw grid
      ctx.strokeStyle = "rgba(0, 255, 255, 0.2)"
      ctx.lineWidth = 1

      // Vertical lines
      for (let x = 0; x < canvas.width; x += gridSize) {
        const offset = Math.sin(time + x * 0.01) * 10
        ctx.beginPath()
        ctx.moveTo(x + offset, 0)
        ctx.lineTo(x + offset, canvas.height)
        ctx.stroke()
      }

      // Horizontal lines
      for (let y = 0; y < canvas.height; y += gridSize) {
        const offset = Math.cos(time + y * 0.01) * 10
        ctx.beginPath()
        ctx.moveTo(0, y + offset)
        ctx.lineTo(canvas.width, y + offset)
        ctx.stroke()
      }

      // Draw floating wireframe cubes
      cubes.forEach((cube, index) => {
        cube.rotX += 0.01
        cube.rotY += 0.015
        cube.rotZ += 0.008

        // Move cubes slowly
        cube.x += Math.sin(time + index) * 0.5
        cube.y += Math.cos(time + index * 1.5) * 0.3

        // Wrap around screen
        if (cube.x > canvas.width + 50) cube.x = -50
        if (cube.x < -50) cube.x = canvas.width + 50
        if (cube.y > canvas.height + 50) cube.y = -50
        if (cube.y < -50) cube.y = canvas.height + 50

        // Draw wireframe cube
        const size = 30 + Math.sin(time + index) * 10
        drawWireframeCube(ctx, cube.x, cube.y, size, cube.rotX, cube.rotY, cube.rotZ)
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [mounted])

  const drawWireframeCube = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
    rotX: number,
    rotY: number,
    rotZ: number,
  ) => {
    const vertices = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ]

    // Apply rotations and project to 2D
    const projected = vertices.map(([vx, vy, vz]) => {
      // Rotate around X axis
      const y1 = vy * Math.cos(rotX) - vz * Math.sin(rotX)
      const z1 = vy * Math.sin(rotX) + vz * Math.cos(rotX)

      // Rotate around Y axis
      const x2 = vx * Math.cos(rotY) + z1 * Math.sin(rotY)
      const z2 = -vx * Math.sin(rotY) + z1 * Math.cos(rotY)

      // Rotate around Z axis
      const x3 = x2 * Math.cos(rotZ) - y1 * Math.sin(rotZ)
      const y3 = x2 * Math.sin(rotZ) + y1 * Math.cos(rotZ)

      // Project to 2D
      const scale = 200 / (200 + z2)
      return [x + x3 * size * scale, y + y3 * size * scale]
    })

    // Draw cube edges
    ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 + Math.sin(time) * 0.2})`
    ctx.lineWidth = 1

    const edges = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0], // Back face
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 4], // Front face
      [0, 4],
      [1, 5],
      [2, 6],
      [3, 7], // Connecting edges
    ]

    edges.forEach(([start, end]) => {
      ctx.beginPath()
      ctx.moveTo(projected[start][0], projected[start][1])
      ctx.lineTo(projected[end][0], projected[end][1])
      ctx.stroke()
    })
  }

  if (!mounted) {
    return <div className="fixed inset-0 bg-black" />
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 bg-black"
      style={{ background: "linear-gradient(45deg, #000000, #001122)" }}
    />
  )
}
