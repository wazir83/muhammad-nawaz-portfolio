import { useState, useEffect } from 'react';
import { Download, X, Film, ImageIcon, Check, FolderGit2, AlertTriangle, Sparkles, Video, ExternalLink, HardDrive, RefreshCw } from 'lucide-react';
import { getPortfolioDB, STORES } from '../utils/portfolioDB';
import { loadStoredProfileMedia } from '../utils/photoStorage';
import { loadStoredHeroVideos } from '../utils/heroVideosStorage';
import { loadAllProjectImagesFromDB } from '../utils/projectImageStorage';
import { loadStoredShowreel } from '../utils/showreelStorage';
import { PROJECTS } from '../data/portfolioData';

interface MediaExporterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface ExportableItem {
  id: string;
  title: string;
  category: 'Uploaded Project Video' | 'Hero Showcase Video' | 'Master Showreel' | 'Profile Media' | 'Project Frame' | 'Project Thumbnail' | 'Active Portfolio Video';
  type: 'video' | 'image';
  url: string;
  blob?: Blob;
  suggestedFilename: string;
  targetFolder: string;
  source: 'uploaded_db' | 'active_portfolio';
}

export default function MediaExporterModal({ isOpen, onClose }: MediaExporterModalProps) {
  const [items, setItems] = useState<ExportableItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedMap, setDownloadedMap] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<'all' | 'videos' | 'images'>('all');

  useEffect(() => {
    if (!isOpen) return;

    async function collectAllMedia() {
      setLoading(true);
      const collected: ExportableItem[] = [];
      const seenFilenames = new Set<string>();

      try {
        const db = await getPortfolioDB().catch(() => null);

        // 1. Scan STORES.PROJECT_VIDEOS for all blobs and custom videos uploaded by user
        if (db && db.objectStoreNames.contains(STORES.PROJECT_VIDEOS)) {
          await new Promise<void>((resolve) => {
            const tx = db.transaction(STORES.PROJECT_VIDEOS, 'readonly');
            const store = tx.objectStore(STORES.PROJECT_VIDEOS);
            const req = store.getAll();

            req.onsuccess = () => {
              const records = req.result || [];
              records.forEach((rec: any) => {
                if (!rec || !rec.projectId) return;

                // If record has a Blob (custom project video upload)
                if (rec.blob && rec.blob instanceof Blob) {
                  const matchedProj = PROJECTS.find((p) => p.id === rec.projectId);
                  const projTitle = matchedProj ? matchedProj.title : rec.projectId;
                  const objectUrl = URL.createObjectURL(rec.blob);
                  const filename = `${rec.projectId}-video.mp4`;

                  collected.push({
                    id: `uploaded-blob-${rec.projectId}`,
                    title: `${projTitle} (Uploaded Video)`,
                    category: 'Uploaded Project Video',
                    type: 'video',
                    url: objectUrl,
                    blob: rec.blob,
                    suggestedFilename: filename,
                    targetFolder: 'public/videos/',
                    source: 'uploaded_db',
                  });
                  seenFilenames.add(filename);
                }

                // If record is hero showcase collection
                if (rec.projectId === 'hero_showcase_videos_collection' && Array.isArray(rec.videos)) {
                  rec.videos.forEach((hv: any, idx: number) => {
                    if (hv.videoUrl) {
                      const fname = hv.filename || `hero-slot-0${idx + 1}.mp4`;
                      collected.push({
                        id: `hero-video-${idx + 1}`,
                        title: `Hero Slot 0${idx + 1}: ${hv.title || 'Video'}`,
                        category: 'Hero Showcase Video',
                        type: 'video',
                        url: hv.videoUrl,
                        suggestedFilename: fname,
                        targetFolder: 'public/videos/',
                        source: hv.videoUrl.startsWith('data:') || hv.videoUrl.startsWith('blob:') ? 'uploaded_db' : 'active_portfolio',
                      });
                      seenFilenames.add(fname);
                    }
                  });
                }

                // If record is master showreel
                if (rec.projectId === 'master_motion_showreel' && rec.videoUrl) {
                  const fname = rec.filename || 'master-showreel.mp4';
                  collected.push({
                    id: 'master-showreel-video',
                    title: rec.title || 'Master Motion Showreel (2026)',
                    category: 'Master Showreel',
                    type: 'video',
                    url: rec.videoUrl,
                    suggestedFilename: fname,
                    targetFolder: 'public/videos/',
                    source: rec.videoUrl.startsWith('data:') || rec.videoUrl.startsWith('blob:') ? 'uploaded_db' : 'active_portfolio',
                  });
                  seenFilenames.add(fname);
                }
              });
              resolve();
            };
            req.onerror = () => resolve();
          });
        }

        // 2. Profile Media (Photo or Video)
        const profile = await loadStoredProfileMedia().catch(() => null);
        if (profile && profile.url) {
          const isUploaded = profile.url.startsWith('data:') || profile.url.startsWith('blob:');
          const fname = profile.type === 'video' ? 'profile-video.mp4' : 'profile-portrait.jpg';
          collected.push({
            id: 'profile-media-item',
            title: `Profile ${profile.type === 'video' ? 'Video' : 'Photo'}`,
            category: 'Profile Media',
            type: profile.type,
            url: profile.url,
            suggestedFilename: fname,
            targetFolder: profile.type === 'video' ? 'public/videos/' : 'public/images/',
            source: isUploaded ? 'uploaded_db' : 'active_portfolio',
          });
          seenFilenames.add(fname);
        }

        // 3. Hero Showcase Videos (if not already collected)
        const heroVideos = await loadStoredHeroVideos().catch(() => []);
        heroVideos.forEach((hv, idx) => {
          const fname = hv.filename || `hero-slot-0${idx + 1}.mp4`;
          if (!seenFilenames.has(fname) && hv.videoUrl) {
            collected.push({
              id: `hero-video-fallback-${idx + 1}`,
              title: `Hero Slot 0${idx + 1}: ${hv.title || 'Video'}`,
              category: 'Hero Showcase Video',
              type: 'video',
              url: hv.videoUrl,
              suggestedFilename: fname,
              targetFolder: 'public/videos/',
              source: hv.videoUrl.startsWith('data:') || hv.videoUrl.startsWith('blob:') ? 'uploaded_db' : 'active_portfolio',
            });
            seenFilenames.add(fname);
          }
        });

        // 4. Project Images & Frames from DB
        const projectImages = await loadAllProjectImagesFromDB().catch(() => ({}));
        Object.entries(projectImages).forEach(([projId, record]) => {
          const matchedProject = PROJECTS.find((p) => p.id === projId);
          const projTitle = matchedProject ? matchedProject.title : projId;

          if (record.customThumbnail) {
            const isUploaded = record.customThumbnail.startsWith('data:') || record.customThumbnail.startsWith('blob:');
            collected.push({
              id: `proj-thumb-${projId}`,
              title: `${projTitle} (Thumbnail)`,
              category: 'Project Thumbnail',
              type: 'image',
              url: record.customThumbnail,
              suggestedFilename: `${projId}-thumb.jpg`,
              targetFolder: 'public/images/',
              source: isUploaded ? 'uploaded_db' : 'active_portfolio',
            });
          }

          if (record.customFrames && record.customFrames.length > 0) {
            record.customFrames.forEach((frameUrl, fIdx) => {
              const isUploaded = frameUrl.startsWith('data:') || frameUrl.startsWith('blob:');
              collected.push({
                id: `proj-frame-${projId}-${fIdx}`,
                title: `${projTitle} (Frame ${fIdx + 1})`,
                category: 'Project Frame',
                type: 'image',
                url: frameUrl,
                suggestedFilename: `${projId}-frame-${fIdx + 1}.jpg`,
                targetFolder: 'public/images/',
                source: isUploaded ? 'uploaded_db' : 'active_portfolio',
              });
            });
          }
        });

        // 5. Active Project Videos from portfolioData (All project MP4 videos)
        PROJECTS.forEach((proj) => {
          if (proj.videoUrl) {
            const vidFilename = `${proj.id}-video.mp4`;
            // Only add if not already added by custom blob upload
            const alreadyHasUploadedBlob = collected.some((it) => it.id === `uploaded-blob-${proj.id}`);
            if (!alreadyHasUploadedBlob) {
              collected.push({
                id: `portfolio-proj-video-${proj.id}`,
                title: `${proj.title} (Project Video)`,
                category: 'Active Portfolio Video',
                type: 'video',
                url: proj.videoUrl,
                suggestedFilename: vidFilename,
                targetFolder: 'public/videos/',
                source: 'active_portfolio',
              });
            }
          }

          // Also add default project thumbnail if not already collected
          const thumbFilename = `${proj.id}-thumb.jpg`;
          const alreadyHasCustomThumb = collected.some((it) => it.id === `proj-thumb-${proj.id}`);
          if (!alreadyHasCustomThumb && proj.thumbnail) {
            collected.push({
              id: `portfolio-proj-thumb-${proj.id}`,
              title: `${proj.title} (Thumbnail)`,
              category: 'Project Thumbnail',
              type: 'image',
              url: proj.thumbnail,
              suggestedFilename: thumbFilename,
              targetFolder: 'public/images/',
              source: 'active_portfolio',
            });
          }
        });

      } catch (err) {
        console.error('Error scanning media assets:', err);
      } finally {
        setItems(collected);
        setLoading(false);
      }
    }

    collectAllMedia();
  }, [isOpen]);

  if (!isOpen) return null;

  // Robust download handler for Blobs, Base64 data URLs, and remote URLs
  const downloadFile = async (item: ExportableItem) => {
    try {
      setDownloadingId(item.id);

      let finalUrl = item.url;
      let needRevoke = false;

      // If item already has a direct Blob
      if (item.blob) {
        finalUrl = URL.createObjectURL(item.blob);
        needRevoke = true;
      } else if (item.url.startsWith('http://') || item.url.startsWith('https://')) {
        // Try fetching remote URL to download directly as a blob file with custom filename
        try {
          const res = await fetch(item.url, { mode: 'cors' });
          if (res.ok) {
            const fetchedBlob = await res.blob();
            finalUrl = URL.createObjectURL(fetchedBlob);
            needRevoke = true;
          }
        } catch {
          // If CORS prevents fetch, fallback to normal direct link
          finalUrl = item.url;
        }
      }

      const a = document.createElement('a');
      a.href = finalUrl;
      a.download = item.suggestedFilename;
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);

      if (needRevoke) {
        setTimeout(() => URL.revokeObjectURL(finalUrl), 5000);
      }

      setDownloadedMap((prev) => ({ ...prev, [item.id]: true }));
    } catch (err) {
      console.error('Download failed:', err);
    } finally {
      setDownloadingId(null);
    }
  };

  const downloadAllFiltered = () => {
    const listToDownload = filteredItems;
    listToDownload.forEach((item, index) => {
      setTimeout(() => {
        downloadFile(item);
      }, index * 600);
    });
  };

  const filteredItems = items.filter((item) => {
    if (activeTab === 'videos') return item.type === 'video';
    if (activeTab === 'images') return item.type === 'image';
    return true;
  });

  const totalVideos = items.filter((i) => i.type === 'video').length;
  const totalImages = items.filter((i) => i.type === 'image').length;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-md">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c0c0a] border border-white/15 text-white flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-black/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#C00000]/20 border border-[#C00000] text-[#C00000]">
              <FolderGit2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-black text-base sm:text-lg uppercase tracking-wider text-white flex items-center gap-2">
                <span>Download All Media for GitHub</span>
                <span className="px-2 py-0.5 bg-[#C00000] text-white text-[10px] font-mono-code font-bold">
                  VIDEOS + PICTURES
                </span>
              </h3>
              <p className="font-mono-code text-xs text-white/60">
                Download your project videos (.mp4) and images (.jpg) to place them inside your <code className="text-amber-300">public/</code> folder.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/50 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Urdu & English Instructions Box */}
        <div className="p-4 bg-white/[0.03] border-b border-white/10 space-y-2 text-xs font-mono-code leading-relaxed">
          <div className="flex items-start gap-2 text-amber-300">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <strong className="text-white font-bold">Aapke Videos Aur Pictures GitHub Par Permanent Kaise Rahain Gay:</strong>
              <p className="text-white/75 mt-1">
                Neeche diye gaye buttons se <span className="text-[#C00000] font-bold">"Download Videos"</span> aur <span className="text-amber-400 font-bold">"Download Images"</span> karein. Download hone ke baad files ko project ke <span className="text-white bg-white/10 px-1 py-0.5">public/videos/</span> aur <span className="text-white bg-white/10 px-1 py-0.5">public/images/</span> folder mein rakh kar GitHub par push karein.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs & Quick Action Bar */}
        <div className="px-5 py-3 border-b border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 bg-white/5 p-1 border border-white/10 text-xs font-mono-code">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1 font-bold uppercase transition-all ${
                activeTab === 'all'
                  ? 'bg-[#C00000] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              All Assets ({items.length})
            </button>
            <button
              onClick={() => setActiveTab('videos')}
              className={`px-3 py-1 font-bold uppercase flex items-center gap-1.5 transition-all ${
                activeTab === 'videos'
                  ? 'bg-[#C00000] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>Videos ({totalVideos})</span>
            </button>
            <button
              onClick={() => setActiveTab('images')}
              className={`px-3 py-1 font-bold uppercase flex items-center gap-1.5 transition-all ${
                activeTab === 'images'
                  ? 'bg-[#C00000] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Images ({totalImages})</span>
            </button>
          </div>

          <button
            onClick={downloadAllFiltered}
            disabled={filteredItems.length === 0}
            className="px-4 py-2 bg-[#C00000] hover:bg-[#a00000] disabled:opacity-50 text-white font-mono-code font-bold uppercase text-xs flex items-center gap-2 transition-all shadow-lg"
          >
            <Download className="w-4 h-4" />
            <span>Download All ({filteredItems.length})</span>
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {loading ? (
            <div className="py-16 text-center text-white/50 font-mono-code text-xs flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 animate-spin text-[#C00000]" />
              <span>Scanning all project videos, hero reels, and images...</span>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-white/10 p-8 space-y-2">
              <Film className="w-8 h-8 text-white/30 mx-auto" />
              <p className="font-mono-code text-sm text-white/80 font-bold">
                No items found in this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3 bg-white/[0.03] border border-white/10 hover:border-white/25 flex items-center justify-between gap-3 transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className={`w-10 h-10 border flex items-center justify-center shrink-0 ${
                      item.type === 'video' 
                        ? 'bg-[#C00000]/10 border-[#C00000]/40 text-[#C00000]' 
                        : 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                    }`}>
                      {item.type === 'video' ? (
                        <Film className="w-5 h-5" />
                      ) : (
                        <ImageIcon className="w-5 h-5" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 truncate">
                        <span className="font-bold text-xs text-white truncate group-hover:text-[#C00000] transition-colors">
                          {item.title}
                        </span>
                      </div>
                      <div className="text-[10px] font-mono-code text-white/50 flex items-center gap-2 mt-0.5 truncate">
                        <span className="text-white/80 font-bold">{item.suggestedFilename}</span>
                        <span>•</span>
                        <span className="text-amber-400">{item.targetFolder}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => downloadFile(item)}
                    disabled={downloadingId === item.id}
                    className={`px-3 py-2 text-xs font-mono-code uppercase font-bold flex items-center gap-1.5 transition-all shrink-0 border ${
                      downloadedMap[item.id]
                        ? 'bg-green-950/70 border-green-500/50 text-green-300'
                        : item.type === 'video'
                        ? 'bg-[#C00000]/20 hover:bg-[#C00000] text-white border-[#C00000]/40 hover:border-[#C00000]'
                        : 'bg-white/10 hover:bg-amber-600 text-white border-white/20 hover:border-amber-600'
                    }`}
                  >
                    {downloadedMap[item.id] ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Saved</span>
                      </>
                    ) : downloadingId === item.id ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Downloading</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-3.5 h-3.5" />
                        <span>Save</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/10 bg-black/80 flex flex-wrap items-center justify-between gap-3">
          <div className="text-[11px] font-mono-code text-white/60 flex items-center gap-2">
            <span>Target:</span>
            <code className="text-amber-300 bg-white/5 px-1.5 py-0.5 border border-white/10">public/videos/</code>
            <code className="text-amber-300 bg-white/5 px-1.5 py-0.5 border border-white/10">public/images/</code>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-white/10 hover:bg-white/20 text-white font-mono-code text-xs uppercase tracking-wider transition-colors"
          >
            Done / Close
          </button>
        </div>

      </div>
    </div>
  );
}
