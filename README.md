# নাসিরের পার্সেল — Remotion প্রজেক্ট (৯:১৬, 1080×1920, 30fps)

## চালানোর কমান্ড
```
npm install
npx remotion studio src/index.ts      # প্রিভিউ
npx remotion render src/index.ts Main out/nasir-parcel.mp4   # রেন্ডার (অনুমতি পেলে)
```
## ফোল্ডার
- `public/voice.mp3` — ভয়েসওভার, `public/sfx/*.wav` — কোড দিয়ে বানানো সাউন্ড ইফেক্ট
- `src/timing.ts` — সিনের শুরুর সময় (`STARTS`) ও `T('শব্দ')` হেলপার (SRT থেকে ফ্রেম বের করে)
- `src/components/` — Character, Icons, Overlays (বাবল/স্ট্যাম্প/নোট/ক্যাপশন/ক্যামেরা), Backgrounds
- `src/scenes/Scene1..9.tsx` — প্রতিটি সিন আলাদা ফাইলে
- `scripts/` — `make_sfx.py` (সাউন্ড), `srt_to_ts.py` (SRT → ডেটা)
## দ্রুত পরিবর্তন
- কোনো পপ-আপ সরাতে/বদলাতে সংশ্লিষ্ট `SceneN.tsx` এর `items` অ্যারে দেখুন।
- সাউন্ডের ভলিউম: `sfx` অ্যারের `vol`; কোনো সাউন্ড বাদ দিতে সেই লাইন মুছুন।
- ক্যাপশনে হাইলাইট শব্দ: `src/theme.ts` এর `KEYS`।
