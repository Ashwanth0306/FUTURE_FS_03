"use client"

import type React from "react"

import {
  Search,
  HomeIcon,
  Radio,
  Plus,
  Music2,
  Heart,
  ChevronRight,
  Play,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  MessageSquare,
  Menu,
  ExternalLink,
  Pause,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useState, useRef, useEffect } from "react"

export default function AppleMusicClone() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState<"off" | "all" | "one">("off")
  const [volume, setVolume] = useState(66)
  const [isDraggingVolume, setIsDraggingVolume] = useState(false)
  const volumeRef = useRef<HTMLDivElement>(null)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleShuffle = () => {
    setIsShuffle(!isShuffle)
  }

  const handleRepeat = () => {
    const modes: ("off" | "all" | "one")[] = ["off", "all", "one"]
    const currentIndex = modes.indexOf(repeatMode)
    const nextMode = modes[(currentIndex + 1) % modes.length]
    setRepeatMode(nextMode)
  }

  const handleSkipBack = () => {
    console.log("[v0] Skip back clicked")
  }

  const handleSkipForward = () => {
    console.log("[v0] Skip forward clicked")
  }

  const handleVolumeChange = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!volumeRef.current) return
    const rect = volumeRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const newVolume = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setVolume(Math.round(newVolume))
  }

  const handleVolumeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDraggingVolume(true)
    handleVolumeChange(e)
  }

  const handleVolumeMouseMove = (e: MouseEvent) => {
    if (isDraggingVolume && volumeRef.current) {
      const rect = volumeRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const newVolume = Math.max(0, Math.min(100, (x / rect.width) * 100))
      setVolume(Math.round(newVolume))
    }
  }

  const handleVolumeMouseUp = () => {
    setIsDraggingVolume(false)
  }

  useEffect(() => {
    window.addEventListener("mousemove", handleVolumeMouseMove)
    window.addEventListener("mouseup", handleVolumeMouseUp)
    return () => {
      window.removeEventListener("mousemove", handleVolumeMouseMove)
      window.removeEventListener("mouseup", handleVolumeMouseUp)
    }
  }, [isDraggingVolume])

  return (
    <div className="flex h-screen bg-white text-gray-900">
      {/* Left Sidebar */}
      <aside className="w-60 border-r border-gray-200 flex flex-col">
        {/* Apple Music Logo */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            <span className="font-semibold text-lg">Music</span>
          </div>
        </div>

        {/* Search */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search" className="pl-9 bg-gray-50 border-gray-200 text-sm h-9" />
          </div>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1">
          <nav className="px-3 space-y-1">
            <Button
              variant="ghost"
              className="w-full justify-start gap-3 bg-gray-100 text-red-500 hover:bg-gray-100 hover:text-red-500"
            >
              <HomeIcon className="w-5 h-5" />
              <span>Home</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100">
              <Plus className="w-5 h-5" />
              <span>New</span>
            </Button>
            <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
              <Radio className="w-5 h-5" />
              <span>Radio</span>
            </Button>

            {/* Library Section */}
            <div className="pt-6">
              <h3 className="px-3 text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Library</h3>
              <Button variant="ghost" className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100">
                <Plus className="w-5 h-5" />
                <span>Recently Added</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <Music2 className="w-5 h-5" />
                <span>Artists</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2" />
                  <path d="M3 9h18" strokeWidth="2" />
                </svg>
                <span>Albums</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <Music2 className="w-5 h-5" />
                <span>Songs</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <span>Made for You</span>
              </Button>
            </div>

            {/* Playlists Section */}
            <div className="pt-6">
              <h3 className="px-3 text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Playlists</h3>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                  />
                </svg>
                <span>All Playlists</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span>Favourite Songs</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-red-500 hover:bg-gray-100">
                <Music2 className="w-5 h-5" />
                <span>90's Vibzzz</span>
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3 text-gray-700 hover:bg-gray-100">
                <Music2 className="w-5 h-5" />
                <span className="flex items-center gap-1">
                  Avalin Avan ! <Heart className="w-4 h-4 ml-1" />
                </span>
              </Button>
            </div>

            {/* Open in Music Link */}
            <div className="pt-4 pb-6">
              <Button variant="ghost" className="w-full justify-start gap-2 text-gray-700 hover:bg-gray-100 text-sm">
                <Music2 className="w-4 h-4" />
                <span>Open in Music</span>
                <ExternalLink className="w-3 h-3 ml-auto" />
              </Button>
            </div>
          </nav>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Player Bar */}
        <header className="border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between px-6 py-3">
            {/* Playback Controls */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className={`${isShuffle ? "text-red-500" : "text-gray-400"} hover:text-gray-600`}
                onClick={handleShuffle}
              >
                <Shuffle className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600"
                onClick={handleSkipBack}
              >
                <SkipBack className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-gray-800"
                onClick={handlePlayPause}
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-gray-600"
                onClick={handleSkipForward}
              >
                <SkipForward className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className={`${repeatMode !== "off" ? "text-red-500" : "text-gray-400"} hover:text-gray-600 relative`}
                onClick={handleRepeat}
              >
                <Repeat className="w-5 h-5" />
                {repeatMode === "one" && (
                  <span className="absolute top-0 right-0 text-[10px] font-bold bg-red-500 text-white rounded-full w-3 h-3 flex items-center justify-center">
                    1
                  </span>
                )}
              </Button>
            </div>

            {/* Album Art Placeholder */}
            <div className="flex-1 flex justify-center">
              <div className="w-12 h-12 bg-gray-200 rounded"></div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-6">
              <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>

              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-gray-600" />
                <div
                  ref={volumeRef}
                  className="w-24 h-1 bg-gray-300 rounded-full relative cursor-pointer"
                  onMouseDown={handleVolumeMouseDown}
                  onClick={handleVolumeChange}
                >
                  <div className="h-1 bg-gray-600 rounded-full absolute left-0" style={{ width: `${volume}%` }}></div>
                  <div
                    className="w-3 h-3 bg-gray-600 rounded-full absolute top-1/2 -translate-y-1/2"
                    style={{ left: `${volume}%`, transform: "translate(-50%, -50%)" }}
                  ></div>
                </div>
              </div>

              <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-800">
                <MessageSquare className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-800">
                <Menu className="w-5 h-5" />
              </Button>
              <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Main Scrollable Content */}
        <ScrollArea className="flex-1">
          <div className="px-6 py-8">
            {/* Hero Section - Large Cards */}
            <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
              {/* Your Essentials Card */}
              <div className="flex-shrink-0 w-64 h-80 rounded-xl overflow-hidden relative bg-gradient-to-br from-blue-700 via-purple-600 to-pink-500">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                  <h2 className="text-4xl font-bold mb-2 text-center">Your</h2>
                  <h2 className="text-4xl font-bold mb-8 text-center">Essentials</h2>
                  <p className="text-xs text-center leading-relaxed">
                    Anirudh Ravichander, Sam C.S., N.R. Raghunanthan, Supriya Joshi and more
                  </p>
                </div>
              </div>

              <div className="flex-shrink-0 w-64 h-80 rounded-xl overflow-hidden relative">
                <img
                  src="/images/apple.png"
                  alt="Jana Nayagan - Thalapathy Vijay"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <p className="text-xs font-medium">Chella Magale (From "Jana Na...</p>
                  <p className="text-xs text-gray-300">Anirudh Ravichander,</p>
                  <p className="text-xs text-gray-300">Thalapathy Vijay, Vivek</p>
                </div>
              </div>

              {/* Love Anthem Album */}
              <div className="flex-shrink-0 w-64 h-80 rounded-xl overflow-hidden relative">
                <img
                  src="/person-singing-with-microphone-warm-orange-lightin.jpg"
                  alt="Love Anthem for World Peace"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                  <p className="text-xs font-medium">Love Anthem for World Peace – ...</p>
                  <p className="text-xs text-gray-300">STR</p>
                  <p className="text-xs text-gray-300">2011</p>
                </div>
              </div>

              {/* Artist Circles */}
              <div className="flex-shrink-0 w-64 h-80 rounded-xl overflow-hidden bg-gradient-to-br from-gray-700 to-gray-900 p-6 flex flex-col items-center justify-center">
                <div className="relative mb-6">
                  <div className="w-28 h-28 rounded-full bg-gray-400 overflow-hidden mb-4">
                    <img
                      src="/portrait-of-south-indian-music-artist.jpg"
                      alt="Artist 1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex gap-2 justify-center">
                    <div className="w-16 h-16 rounded-full bg-gray-400 overflow-hidden">
                      <img
                        src="/portrait-of-south-indian-music-artist-with-beard.jpg"
                        alt="Artist 2"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="w-16 h-16 rounded-full bg-gray-400 overflow-hidden">
                      <img
                        src="/smiling-portrait-of-south-indian-music-artist.jpg"
                        alt="Artist 3"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-white text-sm text-center font-medium">G.V. Prakash Kumar & Similar Artists</p>
              </div>
            </div>

            {/* Recently Played Section */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h2 className="text-2xl font-bold">Recently Played</h2>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>

              <div className="grid grid-cols-5 gap-4">
                {/* Instagram Trending */}
                <div className="group cursor-pointer">
                  <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center relative">
                    <div className="text-center p-6">
                      <h3 className="text-2xl font-bold mb-1">INSTAGRAM</h3>
                      <h3 className="text-2xl font-bold">TRENDING⚡</h3>
                    </div>
                  </div>
                  <p className="text-sm font-medium">INSTAGRAM TRENDING⚡</p>
                </div>

                {/* Phone Na Hello */}
                <div className="group cursor-pointer">
                  <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-red-600 relative">
                    <img
                      src="/red-movie-poster-with-dramatic-text-phone-na-hello.jpg"
                      alt="Phone Na Hello"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium">Phone Na Hello - Single</p>
                  <p className="text-xs text-gray-500">San T, Yangal Pulla Vicky,</p>
                </div>

                {/* Dhurandhar */}
                <div className="group cursor-pointer">
                  <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-black relative">
                    <img
                      src="/dramatic-black-and-white-movie-poster-with-red-acc.jpg"
                      alt="Dhurandhar"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium">Dhurandhar (Original Motion</p>
                  <p className="text-xs text-gray-500">Picture Soundtrack)</p>
                </div>

                {/* Tamil Pub Songs */}
                <div className="group cursor-pointer">
                  <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center relative">
                    <div className="text-center p-6">
                      <h3 className="text-xl font-bold">Tamil Pub /</h3>
                      <h3 className="text-xl font-bold">Party Songs</h3>
                    </div>
                  </div>
                  <p className="text-sm font-medium">Tamil Pub / Party Songs</p>
                </div>

                {/* Baahubali 2 */}
                <div className="group cursor-pointer">
                  <div className="aspect-square rounded-lg overflow-hidden mb-3 bg-orange-400 relative">
                    <img
                      src="/epic-movie-poster-with-dramatic-warrior-scene.jpg"
                      alt="Baahubali 2"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-medium">Baahubali 2 - The Conclusion</p>
                  <p className="text-xs text-gray-500">(Original Motion Picture...</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
