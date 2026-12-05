import { useEffect, useRef, useState } from 'react';
import { Bluetooth, LampDesk, Pause, Play, Volume2, Waves } from 'lucide-react';
import type { SiteConfig, ThreeInOnePillar } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface AboutThreeInOneProps {
  config: SiteConfig;
}

type SoundTrack = 'rain' | 'ocean' | 'fan' | 'forest';

const SOUND_TRACKS: { id: SoundTrack; label: string; subtitle: string }[] = [
  { id: 'rain', label: 'Heavy Rain', subtitle: 'Steady rainfall texture' },
  { id: 'ocean', label: 'Ocean Waves', subtitle: 'Slow rolling tide' },
  { id: 'fan', label: 'Cooling Fan', subtitle: 'Smooth low room hum' },
  { id: 'forest', label: 'Forest Ambience', subtitle: 'Soft night breeze' },
];

function createSeamlessSoundWavUrl(track: SoundTrack): string {
  const sampleRate = 22050;
  const durationSeconds = 4;
  const numSamples = sampleRate * durationSeconds;
  const raw = new Float32Array(numSamples);

  if (track === 'rain') {
    // Warm steady rainfall pink-filtered noise + gentle micro-droplet texture
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let lp = 0;
    for (let i = 0; i < numSamples; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.065;
      b1 = 0.985 * b1 + w * 0.095;
      b2 = 0.92 * b2 + w * 0.14;
      const drop = Math.random() < 0.004 ? (Math.random() * 2 - 1) * 0.25 : 0;
      const mixed = b0 + b1 + b2 + drop + w * 0.08;
      lp = lp + 0.45 * (mixed - lp);
      raw[i] = lp;
    }
  } else if (track === 'ocean') {
    // Audible surf noise modulated smoothly over a 4s seamless swell cycle
    let b0 = 0;
    let b1 = 0;
    let lp = 0;
    for (let i = 0; i < numSamples; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.996 * b0 + w * 0.07;
      b1 = 0.96 * b1 + w * 0.11;
      lp = lp + 0.26 * (b0 + b1 - lp);
      const swell = 0.45 + 0.55 * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / numSamples));
      raw[i] = lp * swell * 1.35;
    }
  } else if (track === 'fan') {
    // Rich warm airflow noise + subtle mid-warmth audible on mobile speakers
    let lp1 = 0;
    let lp2 = 0;
    for (let i = 0; i < numSamples; i++) {
      const w = Math.random() * 2 - 1;
      lp1 = lp1 + 0.14 * (w - lp1);
      lp2 = lp2 + 0.05 * (lp1 - lp2);
      const hum = Math.sin((2 * Math.PI * 120 * i) / sampleRate) * 0.04;
      raw[i] = lp1 * 0.65 + lp2 * 1.1 + hum;
    }
  } else {
    // Forest night breeze: gently swaying filtered air + subtle distant dusk tone
    let b0 = 0;
    let b1 = 0;
    let lp = 0;
    let hp = 0;
    let prevIn = 0;
    for (let i = 0; i < numSamples; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.992 * b0 + w * 0.08;
      b1 = 0.94 * b1 + w * 0.12;
      const sig = b0 + b1;
      hp = 0.92 * (hp + sig - prevIn);
      prevIn = sig;
      lp = lp + 0.35 * (hp - lp);
      const breeze = 0.65 + 0.35 * Math.sin((2 * Math.PI * 2 * i) / numSamples);
      raw[i] = lp * breeze;
    }
  }

  // Smoothly crossfade edges over 0.2s for a seamless loop
  const fadeSamples = Math.floor(sampleRate * 0.2);
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    const head = raw[i];
    const tail = raw[numSamples - fadeSamples + i];
    raw[i] = tail * (1 - t) + head * t;
  }

  // Normalize peak cleanly to 0.72 for comfortable, clearly audible playback
  let peak = 0;
  for (let i = 0; i < numSamples; i++) {
    const abs = Math.abs(raw[i]);
    if (abs > peak) peak = abs;
  }
  const scale = peak > 0 ? 0.72 / peak : 1;

  // Encode 16-bit mono PCM WAV
  const dataByteLength = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataByteLength, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const sample = Math.max(-1, Math.min(1, raw[i] * scale));
    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
    offset += 2;
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

export function AboutThreeInOne({ config }: AboutThreeInOneProps) {
  const { about, product } = config;
  const [activeId, setActiveId] = useState<ThreeInOnePillar['id']>('whitenoise');

  // Sound Preview (4 Interactive Tracks out of 20 built-in)
  const [noisePlaying, setNoisePlaying] = useState(false);
  const [soundTrack, setSoundTrack] = useState<SoundTrack>('rain');
  const [noiseVolume, setNoiseVolume] = useState(0.65);

  // Bluetooth Audio Preview
  const [bluetoothPlaying, setBluetoothPlaying] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const wavUrlsRef = useRef<Partial<Record<SoundTrack, string>>>({});
  const fallbackCtxRef = useRef<AudioContext | null>(null);
  const fallbackSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const fallbackGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    const urls: Partial<Record<SoundTrack, string>> = {
      rain: createSeamlessSoundWavUrl('rain'),
      ocean: createSeamlessSoundWavUrl('ocean'),
      fan: createSeamlessSoundWavUrl('fan'),
      forest: createSeamlessSoundWavUrl('forest'),
    };
    wavUrlsRef.current = urls;

    return () => {
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      try {
        fallbackSourceRef.current?.stop();
        void fallbackCtxRef.current?.close();
      } catch {
        // Cleanup safe
      }
      Object.values(urls).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, []);

  const ensureAudioElement = () => {
    if (!audioElRef.current) {
      const el = new Audio();
      el.loop = true;
      el.preload = 'auto';
      el.setAttribute('playsinline', 'true');
      audioElRef.current = el;
    }
    return audioElRef.current;
  };

  const stopFallbackAudio = () => {
    try {
      fallbackSourceRef.current?.stop();
      fallbackSourceRef.current?.disconnect();
    } catch {
      // Ignore already stopped
    }
    fallbackSourceRef.current = null;
  };

  const stopNoiseAudio = () => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    stopFallbackAudio();
    setNoisePlaying(false);
  };

  const startWebAudioFallback = (track: SoundTrack, volume: number) => {
    stopFallbackAudio();
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) {
      setNoisePlaying(false);
      return;
    }

    if (!fallbackCtxRef.current) {
      fallbackCtxRef.current = new AudioContextCtor();
    }
    const ctx = fallbackCtxRef.current;
    void ctx.resume().then(() => {
      const sampleRate = ctx.sampleRate;
      const numSamples = sampleRate * 3;
      const buffer = ctx.createBuffer(1, numSamples, sampleRate);
      const data = buffer.getChannelData(0);

      let b0 = 0;
      let b1 = 0;
      let lp = 0;
      for (let i = 0; i < numSamples; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.996 * b0 + w * 0.08;
        b1 = 0.94 * b1 + w * 0.14;
        lp = lp + (track === 'fan' ? 0.16 : 0.36) * (b0 + b1 - lp);
        const mod = track === 'ocean' ? 0.5 + 0.5 * Math.sin((2 * Math.PI * i) / numSamples) : 1;
        data[i] = Math.max(-0.9, Math.min(0.9, lp * 2.2 * mod));
      }

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const gain = ctx.createGain();
      gain.gain.value = Math.max(0.05, Math.min(1, volume));
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start(0);

      fallbackSourceRef.current = src;
      fallbackGainRef.current = gain;
      setNoisePlaying(true);
    });
  };

  const startNoiseAudio = (track: SoundTrack, volume: number) => {
    stopFallbackAudio();
    const el = ensureAudioElement();
    if (!wavUrlsRef.current[track]) {
      wavUrlsRef.current[track] = createSeamlessSoundWavUrl(track);
    }
    const url = wavUrlsRef.current[track]!;
    const srcChanged = el.src !== url;
    if (srcChanged) {
      el.src = url;
      el.load();
    } else {
      try {
        el.currentTime = 0;
      } catch {
        // Safe ignore if seekable range not yet initialized
      }
    }
    el.volume = Math.max(0.05, Math.min(1, volume));

    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setNoisePlaying(true);
        })
        .catch(() => {
          startWebAudioFallback(track, volume);
        });
    } else {
      setNoisePlaying(true);
    }
  };

  useEffect(() => {
    const clamped = Math.max(0.05, Math.min(1, noiseVolume));
    if (audioElRef.current) {
      audioElRef.current.volume = clamped;
    }
    if (fallbackGainRef.current) {
      fallbackGainRef.current.gain.value = clamped;
    }
  }, [noiseVolume]);

  const renderPillarIcon = (id: ThreeInOnePillar['id']) => {
    if (id === 'speaker') return <Bluetooth className="w-5 h-5" aria-hidden="true" />;
    if (id === 'whitenoise') return <Waves className="w-5 h-5" aria-hidden="true" />;
    return <LampDesk className="w-5 h-5" aria-hidden="true" />;
  };

  const activePillar = about.pillars.find((p) => p.id === activeId) ?? about.pillars[0];
  const speakerImage =
    product.extraImages[5]?.image ??
    '/assets/aistudio/658D8B4C-8111-40DB-B117-48B8FD61FAFD_53a14bc7.png';
  const whiteNoiseImage =
    product.extraImages[4]?.image ??
    '/assets/aistudio/6E23DEE1-ECAE-45FC-B5B4-D8E938133594_2013e3ab.png';
  const lampImage =
    product.extraImages[6]?.image ??
    '/assets/aistudio/429908A4-F302-4BAF-9DBA-12C1069BF336_99136049.png';

  return (
    <section id="features" className="py-20 sm:py-28 bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C67A28] mb-3">
            {about.kicker}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-medium text-[#261D17] tracking-tight leading-[1.15] mb-4"
            style={{ textWrap: 'balance' }}
          >
            {about.heading}
          </h2>
          <p className="text-base text-[#5C4738] leading-relaxed">
            {about.description}
          </p>
        </div>

        {/* 3 Interactive Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {about.pillars.map((pillar) => {
            const isSelected = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`text-left p-7 rounded-2xl transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#FFFFFF] border-[#C67A28]/60 shadow-sm'
                    : 'bg-[#F3ECE1]/70 border-[#E3D7C7] hover:bg-[#FFFFFF]/80'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#C67A28] text-white'
                        : 'bg-[#E3D7C7]/70 text-[#5C4738]'
                    }`}
                  >
                    {renderPillarIcon(pillar.id)}
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#8C7562]">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="font-display text-xl font-medium text-[#261D17] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#5C4738] leading-relaxed">
                  {pillar.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Product Experience Stage: Sound Preview */}
        <div className="rounded-3xl bg-[#F3ECE1] border border-[#E3D7C7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8C7562] mb-2">
                {activePillar.number} · Interactive Product Experience
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#261D17] mb-3">
                {activePillar.title}
              </h3>
              <p className="text-sm text-[#5C4738] leading-relaxed">
                {activePillar.detail}
              </p>
            </div>

            {/* Sound Preview (4 Interactive Previews of 20 Total Built-in Tracks) */}
            <div className="p-5 rounded-2xl bg-[#FAF6F0] border border-[#E3D7C7] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#261D17]">
                    Sound Preview (4 of 20 Built-in Tracks)
                  </p>
                  <p className="text-xs text-[#6F5D4F]">
                    {noisePlaying
                      ? `Playing preview: ${SOUND_TRACKS.find((t) => t.id === soundTrack)?.label}`
                      : 'Click any track below to preview — 16 more tracks unlock on purchase'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    noisePlaying ? stopNoiseAudio() : startNoiseAudio(soundTrack, noiseVolume)
                  }
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C67A28] text-white text-xs font-semibold hover:bg-[#B46C1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {noisePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{noisePlaying ? 'Stop Audio' : 'Play Selected'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {SOUND_TRACKS.map((track) => {
                  const isActiveTrack = soundTrack === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => {
                        setSoundTrack(track.id);
                        setActiveId('whitenoise');
                        startNoiseAudio(track.id, noiseVolume);
                      }}
                      className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isActiveTrack
                          ? 'bg-[#261D17] border-[#261D17] text-[#FAF6F0]'
                          : 'bg-[#FFFFFF] border-[#E3D7C7] text-[#261D17] hover:border-[#C67A28]'
                      }`}
                    >
                      <span className="block text-xs font-semibold">{track.label}</span>
                      <span
                        className={`block text-[11px] mt-0.5 ${
                          isActiveTrack ? 'text-[#E5A95E]' : 'text-[#6F5D4F]'
                        }`}
                      >
                        {track.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#E3D7C7]/80 text-xs text-[#5C4738]">
                <span>20 calming sounds total · 16 exclusive tracks unlock when you buy ECLIPSE</span>
                <a
                  href="#shop"
                  className="font-semibold text-[#C67A28] hover:underline whitespace-nowrap"
                >
                  Unlock All 20
                </a>
              </div>

              <label className="flex items-center gap-3 text-xs text-[#5C4738]">
                <Volume2 className="w-4 h-4 text-[#8C7562] shrink-0" aria-hidden="true" />
                <span className="shrink-0">Volume</span>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={noiseVolume}
                  onChange={(e) => setNoiseVolume(Number(e.target.value))}
                  className="w-full accent-[#C67A28] cursor-pointer"
                />
              </label>
            </div>

            {/* Optional Bluetooth Stream Visualiser Toggle */}
            {activeId === 'speaker' && (
              <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E3D7C7] flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#261D17]">Bluetooth Speaker Mode</p>
                  <p className="text-[11px] text-[#6F5D4F]">
                    {bluetoothPlaying ? 'Streaming simulation active' : 'Ready for wireless audio pairing'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBluetoothPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#261D17] text-[#FAF6F0] text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  {bluetoothPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{bluetoothPlaying ? 'Pause' : 'Test BT Visual'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Product Visual Stage */}
          <div className="lg:col-span-6 relative bg-[#FAF6F0] flex items-center justify-center overflow-hidden">
            <ResilientImage
              src={activeId === 'lamp' ? lampImage : activeId === 'whitenoise' ? whiteNoiseImage : speakerImage}
              alt={activePillar.title}
              fallbackLabel={activePillar.title}
              className="w-full h-full object-cover relative z-0"
            />
            <div className="absolute bottom-5 left-5 z-20 px-3.5 py-2 rounded-full bg-[#1E1610]/85 backdrop-blur-sm border border-[#FAF6F0]/15 text-xs text-[#FAF6F0]">
              Available in <span className="font-semibold text-[#E5A95E]">7 Ambient Colours</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
