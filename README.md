# mp4-code

ວີດີໂອອະນິເມຊັນແນວຕັ້ງ 1080×1920 ທີ່ສ້າງດ້ວຍໂຄດ (Canvas + Playwright + ffmpeg + numpy).

| ໂຟນເດີ | ວີດີໂອ |
|---|---|
| `baek/` | "ແບກ" 32 ວິນາທີ |
| `baek-trader/` | "ແບກອໍເດີ" 32 ວິນາທີ |
| `baek-90/` | "ແບກອໍເດີ" 90 ວິນາທີ ພ້ອມສຽງພາກລາວ |

## ສ້າງວີດີໂອ

ຕ້ອງມີ Node.js + `playwright` (ພ້ອມ Chromium), Python 3 + `numpy`, ແລະ `ffmpeg`.

```bash
bash baek-90/make.sh   # ໄດ້ baek-90/baek-90.mp4
```

ໄຟລ໌ `.mp4` ບໍ່ໄດ້ເກັບໃນ repository ເພາະສ້າງຄືນໄດ້.

## ແກ້ໄຂ

- ຂໍ້ຄວາມ ແລະ ຊື່ກ່ອງ: ສ່ວນເທິງຂອງ `story.js`
- `baek-90`: ຂໍ້ຄວາມ ແລະ ເວລາຂອງສຽງພາກຢູ່ `timeline.js`, ໄຟລ໌ສຽງພາກຢູ່ `vo/`

ຟອນ Noto Sans Lao: ເບິ່ງ `FONT-LICENSE.txt`.
