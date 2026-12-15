import { useState } from "react";
import { FaChevronDown, FaLock } from "react-icons/fa";
import {FaChrome,FaComputer,FaFileLines,FaFloppyDisk,FaFolderOpen,FaImage,FaMusic,FaRegFloppyDisk,FaVideo,} from "react-icons/fa6";

const songs = [
  { title: "Candy Shop", file: "Candy-Shop.mp3", src: "/Candy-Shop.mp3" },
  { title: "GTA-SA", file: "GTA-Sa.aac", src: "/GTA-Sa.aac" },
];

function ArticleFileExplorer({ section = "drives", onSelectSection }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoMaximized, setVideoMaximized] = useState(true);
  const [videoMinimized, setVideoMinimized] = useState(false);
  const [musicPlayerOpen, setMusicPlayerOpen] = useState(false);
  const [maximized, setMaximized] = useState(true);
  const [minimized, setMinimized] = useState(false);
  const [musicPlayerMaximized, setMusicPlayerMaximized] = useState(true);
  const [musicPlayerMinimized, setMusicPlayerMinimized] = useState(false);
  const [selectedSong, setSelectedSong] = useState(songs[0]);
  if (section == "home") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] text-white p-4">
        <h2 className="mb-3 flex h-9 items-center rounded-md px-1 text-[17px] font-normal">
          Pinned
        </h2>
        <div className="mb-5 flex flex-wrap gap-3 px-4">
          <button
            type="button"
            className="flex w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"
          >
            <FaComputer className="text-2xl text-sky-400" />
            <span>This PC</span>
          </button>
          <button
            type="button"
            onClick={() =>
              window.open(
                "https://www.google.com",
                "_blank",
                "noopener,noreferrer",
              )
            }
            className="flex w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"
          >
            <FaChrome className="text-2xl text-green-500" />
            <span>Chrome</span>
          </button>
          <button
            type="button"
            className="flex w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"
          >
            <FaFolderOpen className="text-2xl text-yellow-400" />
            <span>File Explorer</span>
          </button>
        </div>

        <h2 className="flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Quick access
        </h2>

        <div className="flex flex-wrap gap-3 px-4 py-2">
          {[
            "Desktop",
            "Downloads",
            "Documents",
            "Pictures",
            "Music",
            "Videos",
          ].map((item) => (
            <button className="w-40 rounded-md border border-white/10 bg-white/5 p-4 text-left transition-colors hover:bg-white/10">
              {item}
            </button>
          ))}
        </div>

        <h2 className="mt-5 flex h-9 items-center rounded-md px-1 text-[17px] font-normal">
          Recent files
        </h2>
        <div className="px-4 py-2 text-sm text-[#bdbdbd]">No recent files</div>
      </article>
    );
  } else if (section == "gallery") {
    const images = [
      { name: "CJ.jpg", src: "/CJ.jpg" },
      { name: "mortal.jpg", src: "/mortal.jpg" },
      { name: "wall.jpg", src: "/wall.jpg" },
      { name: "wallpaper.jpg", src: "/wallpaper.jpg" },
    ];

    return (
      <>
        <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
          <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
            Gallery
          </h2>
          <div className="grid grid-cols-2 gap-4 px-2 sm:grid-cols-3 lg:grid-cols-4">
            {images.map((image) => (
              <button
                onClick={() => {
                  setSelectedImage(image);
                  setMaximized(true);
                  setMinimized(false);
                }}
                className="overflow-hidden rounded-md border border-white/10 bg-white/5 text-left hover:bg-white/10"
              >
                <img src={image.src} className="h-36 w-full object-cover" />
                <span className="block truncate px-3 py-2 text-sm">
                  {image.name}
                </span>
              </button>
            ))}
          </div>
        </article>
        {selectedImage && (
          <div
            className={`fixed z-[60] bg-[#191919] text-white ${minimized ? "bottom-4 right-4 rounded-lg" : maximized ? "inset-0 h-screen w-screen" : "inset-10 rounded-lg"}`}
          >
            <nav className="flex h-12 items-center justify-between bg-[#252525] px-4">
              <span>{selectedImage.name}</span>
              <div className="flex h-full">
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  className="w-10 hover:bg-white/10"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMinimized(false);
                    setMaximized(!maximized);
                  }}
                  className="w-12 hover:bg-white/10"
                >
                  □
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedImage(null)}
                  className="w-12 hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            </nav>
            {minimized ? (
              <button
                onClick={() => setMinimized(false)}
                className="p-12"
              ></button>
            ) : (
              <img
                src={selectedImage.src}
                className="h-[calc(100%-3rem)] w-full object-contain p-4"
              />
            )}
          </div>
        )}
      </>
    );
  } else if (section == "personal") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          CJ - Personal
        </h2>

        <div className="mb-5 flex flex-wrap gap-3">
          {["Personal", "Projects", "Shared"].map((folder) => (
            <div className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3">
              <FaFolderOpen className="text-2xl text-yellow-400" />
              <span>{folder}</span>
            </div>
          ))}
        </div>

        <div className="mb-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <figure className="overflow-hidden rounded-md border border-white/10 bg-white/5">
            <img
              src="/CJ.jpg"
              alt="CJ profile"
              className="h-36 w-full object-cover"
            />
            <figcaption className="px-3 py-2 text-sm">CJ.jpg</figcaption>
          </figure>

          <figure className="overflow-hidden rounded-md border border-white/10 bg-white/5">
            <img
              src="/wall.jpg"
              alt="Personal wallpaper"
              className="h-36 w-full object-cover"
            />
            <figcaption className="px-3 py-2 text-sm">wall.jpg</figcaption>
          </figure>
        </div>

        <div className="flex flex-col">
          {["Budget.xlsx", "Personal notes.txt", "Project plan.pdf"].map(
            (file) => (
              <div
                key={file}
                className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"
              >
                <FaFileLines className="text-xl text-sky-300" />
                <span>{file}</span>
              </div>
            ),
          )}
        </div>
      </article>
    );
    
  } else if (section == "desktop") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Desktop
        </h2>
        <div className="flex flex-wrap gap-3">
          {["Final Project", "README.md", "wallpaper.jpg", "Recycle Bin"].map(
            (item) => (
              <div className="flex min-w-44 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3">
                {item === "Final Project" || item === "Recycle Bin" ? (
                  <FaFolderOpen className="text-2xl text-yellow-400" />
                ) : (
                  <FaFileLines className="text-xl text-sky-300" />
                )}
                <span>{item}</span>
              </div>
            ),
          )}
        </div>
      </article>
    );
  } else if (section == "download") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Downloads
        </h2>
        <div className="flex flex-col">
          {["project.zip", "setup.exe", "notes.pdf", "wallpaper.jpg"].map(
            (file) => (
              <div className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10">
                <FaFileLines className="text-xl text-sky-300" />
                <span>{file}</span>
              </div>
            ),
          )}
        </div>
      </article>
    );
  } else if (section == "document") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Documents
        </h2>
        <div className="flex flex-wrap gap-3">
          {["School", "Work"].map((folder) => (
            <div
              key={folder}
              className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"
            >
              <FaFolderOpen className="text-2xl text-yellow-400" />
              <span>{folder}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-col">
          {[
            "Resume.docx",
            "Project proposal.pdf",
            "Meeting notes.docx",
            "Reading list.txt",
          ].map((file) => (
            <div
              key={file}
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"
            >
              <FaFileLines className="text-xl text-sky-300" />
              <span>{file}</span>
            </div>
          ))}
        </div>
      </article>
    );
  } else if (section == "music") {
    return (
      <>
        <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
          <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
            Music
          </h2>
          <div className="flex flex-wrap gap-3">
            {songs.map((song) => (
              <button
                onClick={() => {
                  setSelectedSong(song);
                  setMusicPlayerOpen(true);
                  setMusicPlayerMaximized(true);
                  setMusicPlayerMinimized(false);
                }}
                className="flex h-40 w-35 flex-col items-center justify-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left hover:bg-white/10"
              >
                <FaMusic className="text-xl text-pink-400" size={60} />
                <span className="text-xl font-bold">{song.title}</span>
              </button>
            ))}
          </div>
        </article>
        {musicPlayerOpen && (
          <div
            className={`fixed z-[60] flex flex-col bg-[#191919] text-white ${musicPlayerMinimized ? "bottom-4 right-4 w-80 rounded-lg border border-white/20 shadow-2xl" : musicPlayerMaximized ? "inset-0 h-screen w-screen" : "left-1/2 top-1/2 h-[80vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/20 shadow-2xl"}`}
          >
            <nav className="flex h-12 shrink-0 items-center justify-between bg-[#252525] px-4">
              <span>Music Player - {selectedSong.file}</span>
              <div className="flex h-full">
                <button
                  onClick={() => setMusicPlayerMinimized(true)}
                  className="w-12 hover:bg-white/10"
                >
                  −
                </button>
                <button
                  onClick={() => {
                    setMusicPlayerMinimized(false);
                    setMusicPlayerMaximized(!musicPlayerMaximized);
                  }}
                  className="w-12 hover:bg-white/10"
                >
                  □
                </button>
                <button
                  onClick={() => {
                    setMusicPlayerOpen(false);
                  }}
                  className="w-12 hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            </nav>
            <section
              className={
                musicPlayerMinimized
                  ? "hidden"
                  : "flex flex-1 flex-col items-center justify-center gap-6 p-8"
              }
            >
              <FaMusic className="text-6xl text-pink-400" />
              <h2 className="text-xl">{selectedSong.title}</h2>
              <audio
                controls
                autoPlay
                src={selectedSong.src}
                className="w-full max-w-xl"
              />
            </section>
          </div>
        )}
      </>
    );
  } else if (section == "video") {
    const videos = [
      {
        name: "Rocky III",
        file: "Rocky.3.1080p_Iran-Film.mkv",
        src: "/Rocky.3.1080p_Iran-Film.mkv",
      },
    ];

    return (
      <>
        <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
          <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
            Videos
          </h2>
          <div className="flex flex-wrap gap-3">
            {videos.map((video) => (
              <button
                key={video.file}
                type="button"
                onClick={() => {
                  if (video.src) {
                    setSelectedVideo(video);
                    setVideoMaximized(true);
                    setVideoMinimized(false);
                  }
                }}
                className="flex h-40 w-35 flex-col items-center justify-center gap-3 rounded-md border border-white/10 bg-white/5 p-3 text-left transition-colors hover:bg-white/10"
              >
                <FaVideo className="text-purple-400" size={60} />
                <span className="text-xl font-bold">{video.name}</span>
              </button>
            ))}
          </div>
        </article>
        {selectedVideo && (
          <div
            className={`fixed z-[60] flex flex-col bg-[#191919] text-white ${videoMinimized ? "bottom-4 right-4 h-16 w-80 rounded-lg border border-white/20 shadow-2xl" : videoMaximized ? "inset-0 h-screen w-screen" : "left-1/2 top-1/2 h-[80vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/20 shadow-2xl"}`}
          >
            <nav className="flex h-12 shrink-0 items-center justify-between bg-[#252525] px-4">
              <span>{selectedVideo.name}</span>
              <div className="flex h-full">
                <button
                  type="button"
                  onClick={() => setVideoMinimized(true)}
                  aria-label="Minimize video player"
                  className="w-12 hover:bg-white/10"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVideoMinimized(false);
                    setVideoMaximized(!videoMaximized);
                  }}
                  aria-label="Toggle video player size"
                  className="w-12 hover:bg-white/10"
                >
                  □
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="h-full w-12 hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            </nav>
            {videoMinimized ? (
              <button
                onClick={() => setVideoMinimized(false)}
                className="flex-1"
              >
                {" "}
                {selectedVideo.name}
              </button>
            ) : (
              <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 p-4">
                <video
                  controls
                  autoPlay
                  playsInline
                  className="max-h-full max-w-full"
                  src={selectedVideo.src}
                ></video>
              </div>
            )}
          </div>
        )}
      </>
    );
  } else if (section == "grove-street") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Grove Street
        </h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {["Family", "Neighborhood"].map((folder) => (
            <div
              key={folder}
              className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"
            >
              <FaFolderOpen className="text-2xl text-yellow-400" />
              <span>{folder}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          {[
            "Meetup plan.txt",
            "Grove Street map.png",
            "Weekend photos.zip",
          ].map((file) => (
            <div
              key={file}
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"
            >
              <FaFileLines className="text-xl text-sky-300" />
              <span>{file}</span>
            </div>
          ))}
        </div>
      </article>
    );
  } else if (section == "ryder") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Ryder Pictures
        </h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {["Camera Roll", "Edited"].map((folder) => (
            <div
              key={folder}
              className="flex min-w-40 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"
            >
              <FaFolderOpen className="text-2xl text-yellow-400" />
              <span>{folder}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          {["Ryder portrait.jpg", "Lowrider.jpg", "Family album.zip"].map(
            (file) => (
              <div
                key={file}
                className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"
              >
                <FaImage className="text-xl text-sky-300" />
                <span>{file}</span>
              </div>
            ),
          )}
        </div>
      </article>
    );
  } else if (section == "this-pc") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-3 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          <FaChevronDown className="text-[13px] text-[#dedede]" />
          Devices and drives
        </h2>
        <div className="flex flex-wrap gap-5 px-4 py-2">
          <button
            type="button"
            onClick={() => onSelectSection("local-disk")}
            className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left transition-all duration-150 hover:bg-white/10"
          >
            <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
              <FaFloppyDisk className="text-[48px] text-[#b8c5cc]" />
              <span className="absolute bottom-0 left-0 rounded-sm bg-[#1688d4] px-0.5 text-[14px] font-bold leading-4 text-white">
                ▦
              </span>
              <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="mb-1 block truncate text-[17px] leading-5">
                Local Disk (C:)
              </span>
              <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]">
                <span className="block h-full w-[55%] bg-[#087bd1]" />
              </span>
              <span className="mt-1 block text-[16px] leading-5">
                125 GB free of 280 GB
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => onSelectSection("new-volume")}
            className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left transition-all duration-150 hover:bg-white/10"
          >
            <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
              <FaRegFloppyDisk className="text-[48px] text-[#b8c5cc]" />
              <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="mb-1 block truncate text-[17px] leading-5">
                New Volume (D:)
              </span>
              <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]">
                <span className="block h-full w-[33%] bg-[#087bd1]" />
              </span>
              <span className="mt-1 block text-[16px] leading-5">
                130 GB free of 195 GB
              </span>
            </span>
          </button>
        </div>
      </article>
    );
  } else if (section == "local-disk") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          Local Disk (C:)
        </h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {["Program Files", "Users", "Windows"].map((folder) => (
            <div
              key={folder}
              className="flex min-w-44 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"
            >
              <FaFolderOpen className="text-2xl text-yellow-400" />
              <span>{folder}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          {["pagefile.sys", "system.log", "setup.ini"].map((file) => (
            <div
              key={file}
              className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"
            >
              <FaFileLines className="text-xl text-sky-300" />
              <span>{file}</span>
            </div>
          ))}
        </div>
      </article>
    );
  } else if (section == "new-volume") {
    return (
      <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] p-4 text-white">
        <h2 className="mb-4 flex h-9 items-center gap-2 rounded-md px-1 text-[17px] font-normal">
          New Volume (D:)
        </h2>
        <div className="mb-4 flex flex-wrap gap-3">
          {["Backups", "Media", "Projects"].map((folder) => (
            <div
              key={folder}
              className="flex min-w-44 items-center gap-3 rounded-md border border-white/10 bg-white/5 p-3"
            >
              <FaFolderOpen className="text-2xl text-yellow-400" />
              <span>{folder}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col">
          {["Archive.zip", "Family backup.bak", "Project files.zip"].map(
            (file) => (
              <div
                key={file}
                className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-white/10"
              >
                <FaFileLines className="text-xl text-sky-300" />
                <span>{file}</span>
              </div>
            ),
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="h-full min-w-0 flex-1 overflow-auto bg-[#191919] text-white p-4">
      <h2 className="flex h-9 items-center gap-2 hover:bg-[#4b4b4b] rounded-md transition-all duration-150 px-1 text-[17px] font-normal">
        <FaChevronDown className="text-[13px] text-[#dedede]" />
        Devices and drives
      </h2>
      <div className="flex flex-wrap gap-5 px-4 py-2">
        <button
          className="flex w-[360px] transition-all duration-150 max-w-full items-center gap-2 rounded-sm p-1 text-left hover:bg-white/10"
          onClick={() => onSelectSection("local-disk")}
        >
          <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
            <FaFloppyDisk className="text-[48px] text-[#b8c5cc]" />
            <span className="absolute bottom-0 left-0 rounded-sm bg-[#1688d4] px-0.5 text-[14px] font-bold leading-4 text-white">
              ▦
            </span>
            <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="mb-1 block truncate text-[17px] leading-5">
              Local Disk (C:)
            </span>
            <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]">
              <span className="block h-full w-[55%] bg-[#087bd1]" />
            </span>
            <span className="mt-1 block text-[16px] leading-5">
              125 GB free of 280 GB
            </span>
          </span>
        </button>

        <button
          className="flex w-[360px] max-w-full items-center gap-2 rounded-sm p-1 text-left hover:bg-white/10 transition-all duration-150"
          onClick={() => onSelectSection("new-volume")}
        >
          <span className="relative flex h-[54px] w-[68px] shrink-0 items-center justify-center">
            <FaRegFloppyDisk className="text-[48px] text-[#b8c5cc]" />
            <FaLock className="absolute right-0 top-0 text-[27px] text-[#c5d0d5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="mb-1 block truncate text-[17px] leading-5">
              New Volume (D:)
            </span>
            <span className="block h-[23px] w-full border border-[#d6d6d6] bg-[#e6e6e6]">
              <span className="block h-full w-[33%] bg-[#087bd1]" />
            </span>
            <span className="mt-1 block text-[16px] leading-5">
              130 GB free of 195 GB
            </span>
          </span>
        </button>
      </div>
    </article>
  );
}

export default ArticleFileExplorer;
