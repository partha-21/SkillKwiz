"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, MotionConfig } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Play } from "lucide-react"

type AuthMode = "signin" | "signup"

export default function LoginSection() {
  const [mode, setMode] = useState<AuthMode>("signin")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo only: there is no backend, so route to Services with the selected mode.
    router.push(mode === "signin" ? "/services?login=1" : "/services?signup=1")
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="py-16 md:py-20 bg-[#00205b]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center"
          >
            {/* Left side: Video thumbnail card */}
            <div className="bg-white rounded-2xl p-4 shadow-xl">
              <Link
                href="/about?play=1#about-video"
                aria-label="Play the SkillKwiz video on About Us"
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-lg bg-white"
              >
                <Image
                  src="/images/homepage/8.png"
                  alt="Skill Assessment Library"
                  fill
                  sizes="(min-width: 768px) 480px, 100vw"
                  className="object-contain"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-white shadow-md transition-transform group-hover:scale-105 group-hover:bg-black/75">
                    <Play className="ml-0.5 h-6 w-6 fill-white" />
                  </span>
                </span>
              </Link>
            </div>

            {/* Right side: Standalone rounded Sign In / Sign Up card */}
            <div className="bg-[#004494] rounded-2xl p-7 md:p-8 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h2 className="text-xl font-bold text-white">
                  {mode === "signin" ? "Sign in to SkillKwiz" : "Sign up for SkillKwiz"}
                </h2>

                <div className="inline-flex items-center rounded-full bg-[#002a63] p-1">
                  <button
                    type="button"
                    aria-pressed={mode === "signin"}
                    onClick={() => setMode("signin")}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      mode === "signin" ? "bg-white text-[#004494]" : "text-white/90 hover:text-white"
                    }`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    aria-pressed={mode === "signup"}
                    onClick={() => setMode("signup")}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      mode === "signup" ? "bg-white text-[#004494]" : "text-white/90 hover:text-white"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Email"
                    aria-label="Email"
                    required
                    className="w-full bg-[#e5e7eb] text-gray-800 placeholder-gray-500 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Password"
                    aria-label="Password"
                    required
                    className="w-full bg-[#e5e7eb] text-gray-800 placeholder-gray-500 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center text-white cursor-pointer">
                    <input type="checkbox" className="h-4 w-4 mr-2 rounded accent-white" />
                    Remember me
                  </label>
                  <Link href="/services" className="text-white underline hover:text-white/80">
                    Forget Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] text-white py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-md"
                >
                  {mode === "signin" ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-center text-sm text-white/90 pt-1">
                  {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
                  {mode === "signin" ? (
                    <Link href="/services?signup=1" className="font-semibold text-[#f6c648] hover:underline">
                      Sign Up on Services
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setMode("signin")}
                      className="font-semibold text-[#f6c648] hover:underline"
                    >
                      Sign In
                    </button>
                  )}
                </p>

                <div className="text-center text-white pt-1">
                  <p className="text-xs text-white/80 mb-3">— Or Login with —</p>
                  <div className="flex justify-center space-x-3">
                    <button
                      type="button"
                      aria-label="Sign in with Google"
                      onClick={() => router.push("/services?login=1")}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                    >
                      <img src="/images/homepage/google 1.svg" alt="Google" className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Sign in with Apple"
                      onClick={() => router.push("/services?login=1")}
                      className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                          fill="black"
                        />
                        <path
                          d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                          fill="black"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

