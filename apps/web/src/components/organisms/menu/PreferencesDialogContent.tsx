import { MusicIcon, SunIcon, ThumbsUpIcon, Volume1Icon } from "lucide-react";
import React, { useState } from "react";
import readySingleSound from "@/assets/sounds/ready-single.wav";
import { Button } from "@/components/ui/button";
import {
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useAudio } from "@/hooks/useAudio";
import { usePreferencesStore } from "@/store/usePreferencesStore";

const items = [
  { label: "Jasny", value: "light" },
  { label: "Ciemny", value: "dark" },
  { label: "Systemowy", value: "system" },
];

export const PreferencesDialogContent = () => {
  const {
    volumeLevel,
    setVolumeLevel,
    theme,
    setTheme,
    autoReadyAfterVoting,
    setAutoReadyAfterVoting,
    autoReadyAfterDraw,
    setAutoReadyAfterDraw,
  } = usePreferencesStore();
  const { playAudio } = useAudio();
  const [tempVolumeLevel, setTempVolumeLevel] = useState(volumeLevel);

  return (
    <DialogContent showCloseButton={false} onClick={(e) => e.stopPropagation()}>
      <DialogHeader>
        <DialogTitle>Ustawienia</DialogTitle>
      </DialogHeader>

      <div className={"flex flex-col gap-4 w-full"}>
        <div className={"flex flex-row gap-2 items-center"}>
          <Volume1Icon className={"size-6"} />
          Efekty dźwiękowe w aplikacji
        </div>

        <div className={"flex items-center gap-3"}>
          <Slider
            aria-label={"Głośność efektów"}
            value={[tempVolumeLevel]}
            onValueChange={(value) => {
              setTempVolumeLevel(value as number);
            }}
            onValueCommitted={async (value) => {
              const level = value as number;
              setTempVolumeLevel(level);
              setVolumeLevel(level);

              await playAudio(readySingleSound, { volumeLevel: level });
            }}
            min={0}
            max={1}
            step={0.05}
          />
          <VolumeValue level={tempVolumeLevel} />
        </div>

        <div className={"flex flex-row gap-2 items-center mt-4"}>
          <MusicIcon className={"size-6"} />
          Muzyka w aplikacji
        </div>

        <MusicPreferenceSlider />

        <div className={"flex flex-row gap-2 items-center mt-4"}>
          <SunIcon className={"size-6"} />
          Motyw
        </div>

        <Select
          value={theme}
          itemToStringLabel={(item) => {
            const found = items.find((i) => i.value === item);
            return found ? found.label : "";
          }}
          onValueChange={(theme) => setTheme(theme ?? "system")}
        >
          <SelectTrigger className="w-45">
            <SelectValue placeholder="Motyw" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <div className={"flex flex-row gap-2 items-center mt-4"}>
          <ThumbsUpIcon className={"size-6"} />
          Retrospektywa
        </div>

        <div className={"flex flex-row gap-2 items-center"}>
          <Switch
            id="auto-ready"
            checked={autoReadyAfterVoting}
            onCheckedChange={(checked) => setAutoReadyAfterVoting(checked)}
          />
          <Label htmlFor="auto-ready" className={"ml-2"}>
            Automatyczna gotowość po zagłosowaniu na tematy
          </Label>
        </div>

        <div className={"flex flex-row gap-2 items-center"}>
          <Switch
            id="auto-ready-draw"
            checked={autoReadyAfterDraw}
            onCheckedChange={(checked) => setAutoReadyAfterDraw(checked)}
          />
          <Label htmlFor="auto-ready-draw" className={"ml-2"}>
            Automatyczna gotowość po wylosowaniu na maszynie losującej
          </Label>
        </div>
      </div>

      <DialogFooter>
        <DialogClose render={<Button variant={"outline"}>Zamknij</Button>} />
      </DialogFooter>
    </DialogContent>
  );
};

export const MusicPreferenceSlider = () => {
  const { musicVolumeLevel, setMusicVolumeLevel } = usePreferencesStore();
  const [tempMusicVolumeLevel, setTempMusicVolumeLevel] =
    useState(musicVolumeLevel);
  const { playAudio } = useAudio();

  return (
    <div className={"flex items-center gap-3"}>
      <Slider
        aria-label={"Głośność muzyki"}
        value={[tempMusicVolumeLevel]}
        onValueChange={(value) => {
          setTempMusicVolumeLevel(value as number);
        }}
        onValueCommitted={async (value) => {
          const level = value as number;
          setTempMusicVolumeLevel(level);
          setMusicVolumeLevel(level);

          await playAudio(readySingleSound, {
            volumeLevel: level,
            channel: "music",
          });
        }}
        min={0}
        max={1}
        step={0.05}
      />
      <VolumeValue level={tempMusicVolumeLevel} />
    </div>
  );
};

const VolumeValue = ({ level }: { level: number }) => (
  <output
    aria-live="polite"
    className={"w-12 shrink-0 text-right font-mono text-sm tabular-nums"}
  >
    {Math.round(level * 100)}%
  </output>
);
