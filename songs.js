// คลังเพลงของสโนวี่ (เพลงที่ Claude เพิ่มให้ อยู่ในไฟล์นี้)
// R = มือขวา, L = มือซ้าย, | = เส้นกั้นห้อง, ตัวอย่างโน้ต: D4 (1 จังหวะ)  A4:2 (2 จังหวะ)  Bb4  C#3  - (หยุดทั้งห้อง)  -:2 (หยุด 2 จังหวะ)
// =1 เลขนิ้ว, ( ) เส้นโยงเสียง, ~ เสียงโยงไปโน้ตถัดไปไม่ต้องกดซ้ำ, ! บังคับให้แสดงเครื่องหมาย, C4+E4 กดพร้อมกัน
// [G7] หน้าโน้ต = ชื่อคอร์ดที่แสดงเหนือโน้ต (ถ้าทั้งเพลงไม่ใส่เลย โปรแกรมจะเดาจากคอร์ดที่กดพร้อมกัน 3 ตัวขึ้นไป)
// key = จำนวนชาร์ป (+) หรือแฟลต (-) ต้นบรรทัด
window.SONGS = [
  {
    id: 'twinkle', title: 'Twinkle Twinkle Little Star', time: '4/4', key: 0, perLine: 4,
    R: `C4=1 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 |
G4 G4 F4 F4 | E4 E4 D4:2 | G4 G4 F4 F4 | E4 E4 D4:2 |
C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2`,
    L: `[C]C3:4=5 | [F]F3:2 [C]C3:2 | [F]F3:2 [C]C3:2 | [G]G3:2 [C]C3:2 |
[C]C3:2 [F]F3:2 | [C]C3:2 [G]G3:2 | [C]C3:2 [F]F3:2 | [C]C3:2 [G]G3:2 |
[C]C3:4 | [F]F3:2 [C]C3:2 | [F]F3:2 [C]C3:2 | [G]G3:2 [C]C3:2`
  },
  {
    id: 'c-major-scale', kind: 'drill', title: 'C major: สเกลขึ้น–ลง', time: '4/4', key: 0, perLine: 3,   // บรรทัด 1 ขึ้น บรรทัด 2 ลง
    R: `C4:2=1 D4=2 E4=3 | F4=1 G4=2 A4=3 B4=4 | C5:4=5 |
C5:2=5 B4=4 A4=3 | G4=2 F4=1 E4=3 D4=2 | C4:4=1`,
    L: `C3:2=5 D3=4 E3=3 | F3=2 G3=1 A3=3 B3=2 | C4:4=1 |
C4:2=1 B3=2 A3=3 | G3=1 F3=2 E3=3 D3=4 | C3:4=5`
  },
  {
    id: 'c-major-chords-up', kind: 'drill', title: 'C major: คอร์ด เบสขึ้น', time: '4/4', key: 0, perLine: 2,   // C C G7 C
    R: `[C]C4+E4+G4:2 [C]C4+E4+G4:2 | [G7]B3+F4+G4:2=1,4,5 [C]C4+E4+G4:2`,
    L: `C3:2 C3:2 | G3:2 C3:2`
  },
  {
    id: 'c-major-chords-down', kind: 'drill', title: 'C major: คอร์ด เบสลง', time: '4/4', key: 0, perLine: 2,   // มือขวาใช้ชุดเดียวกับเบสขึ้น (หนังสือไม่ได้พิมพ์ไว้)
    R: `[C]C4+E4+G4:2 [C]C4+E4+G4:2 | [G7]B3+F4+G4:2=1,4,5 [C]C4+E4+G4:2`,
    L: `C3:2=1 C3:2 | G2:2=4 C3:2=1`
  },
  {
    id: 'g-major-scale', kind: 'drill', title: 'G major: สเกลขึ้น–ลง', time: '4/4', key: 1, perLine: 3,
    R: `G4:2=1 A4=2 B4=3 | C5=1 D5=2 E5=3 F#5=4 | G5:4=5 |
G5:2=5 F#5=4 E5=3 | D5=2 C5=1 B4=3 A4=2 | G4:4=1`,
    L: `G3:2=5 A3=4 B3=3 | C4=2 D4=1 E4=3 F#4=2 | G4:4=1 |
G4:2=1 F#4=2 E4=3 | D4=1 C4=2 B3=3 A3=4 | G3:4=5`
  },
  {
    id: 'g-major-chords-up', kind: 'drill', title: 'G major: คอร์ด เบสขึ้น', time: '4/4', key: 1, perLine: 2,
    R: `[G]G4+B4+D5:2 [G]G4+B4+D5:2 | [D7]F#4+C5+D5:2=1,4,5 [G]G4+B4+D5:2`,
    L: `G3:2 G3:2 | D4:2 G3:2`
  },
  {
    id: 'g-major-chords-down', kind: 'drill', title: 'G major: คอร์ด เบสลง', time: '4/4', key: 1, perLine: 2,
    R: `[G]G4+B4+D5:2 [G]G4+B4+D5:2 | [D7]F#4+C5+D5:2=1,4,5 [G]G4+B4+D5:2`,
    L: `G3:2=1 G3:2 | D3:2=4 G3:2=1`
  },
  {
    id: 'f-major-scale', kind: 'drill', title: 'F major: สเกลขึ้น–ลง', time: '4/4', key: -1, perLine: 3,
    R: `F4:2=1 G4=2 A4=3 | Bb4=4 C5=1 D5=2 E5=3 | F5:4=4 |
F5:2=4 E5=3 D5=2 | C5=1 Bb4=4 A4=3 G4=2 | F4:4=1`,
    L: `F3:2=5 G3=4 A3=3 | Bb3=2 C4=1 D4=3 E4=2 | F4:4=1 |
F4:2=1 E4=2 D4=3 | C4=1 Bb3=2 A3=3 G3=4 | F3:4=5`
  },
  {
    id: 'f-major-chords-up', kind: 'drill', title: 'F major: คอร์ด เบสขึ้น', time: '4/4', key: -1, perLine: 2,
    R: `[F]F4+A4+C5:2 [F]F4+A4+C5:2 | [C7]E4+Bb4+C5:2=1,4,5 [F]F4+A4+C5:2`,
    L: `F3:2 F3:2 | C4:2 F3:2`
  },
  {
    id: 'f-major-chords-down', kind: 'drill', title: 'F major: คอร์ด เบสลง', time: '4/4', key: -1, perLine: 2,
    R: `[F]F4+A4+C5:2 [F]F4+A4+C5:2 | [C7]E4+Bb4+C5:2=1,4,5 [F]F4+A4+C5:2`,
    L: `F3:2=1 F3:2 | C3:2=4 F3:2=1`
  },
  {
    id: 'a-minor-scale', kind: 'drill', title: 'A minor: สเกลขึ้น–ลง', time: '4/4', key: 0, perLine: 3,
    R: `A3:2=1 B3=2 C4=3 | D4=1 E4=2 F#4=3 G#4=4 | A4:4=5 |
A4:2=5 G4!=4 F4!=3 | E4=2 D4=1 C4=3 B3=2 | A3:4=1`,
    L: `A2:2=5 B2=4 C3=3 | D3=2 E3=1 F#3=3 G#3=2 | A3:4=1 |
A3:2=1 G3!=2 F3!=3 | E3=1 D3=2 C3=3 B2=4 | A2:4=5`
  },
  {
    id: 'a-minor-chords-up', kind: 'drill', title: 'A minor: คอร์ด เบสขึ้น', time: '4/4', key: 0, perLine: 2,
    R: `[Am]A3+C4+E4:2 [Am]A3+C4+E4:2 | [E7]G#3+D4+E4:2=1,4,5 [Am]A3+C4+E4:2`,
    L: `A2:2 A2:2 | E3:2 A2:2`
  },
  {
    id: 'a-minor-chords-down', kind: 'drill', title: 'A minor: คอร์ด เบสลง', time: '4/4', key: 0, perLine: 2,
    R: `[Am]A3+C4+E4:2 [Am]A3+C4+E4:2 | [E7]G#3+D4+E4:2=1,4,5 [Am]A3+C4+E4:2`,
    L: `A2:2=1 A2:2 | E2:2=4 A2:2=1`
  },
  {
    id: 'd-minor-scale', kind: 'drill', title: 'D minor: สเกลขึ้น–ลง', time: '4/4', key: -1, perLine: 3,
    R: `D4:2=1 E4=2 F4=3 | G4=1 A4=2 B4=3 C#5=4 | D5:4=5 |
D5:2=5 C5!=4 Bb4!=3 | A4=2 G4=1 F4=3 E4=2 | D4:4=1`,
    L: `D3:2=5 E3=4 F3=3 | G3=2 A3=1 B3=3 C#4=2 | D4:4=1 |
D4:2=1 C4!=2 Bb3!=3 | A3=1 G3=2 F3=3 E3=4 | D3:4=5`
  },
  {
    id: 'd-minor-chords-up', kind: 'drill', title: 'D minor: คอร์ด เบสขึ้น', time: '4/4', key: -1, perLine: 2,
    R: `[Dm]D4+F4+A4:2 [Dm]D4+F4+A4:2 | [A7]C#4+G4+A4:2=1,4,5 [Dm]D4+F4+A4:2`,
    L: `D3:2 D3:2 | A3:2 D3:2`
  },
  {
    id: 'd-minor-chords-down', kind: 'drill', title: 'D minor: คอร์ด เบสลง', time: '4/4', key: -1, perLine: 2,
    R: `[Dm]D4+F4+A4:2 [Dm]D4+F4+A4:2 | [A7]C#4+G4+A4:2=1,4,5 [Dm]D4+F4+A4:2`,
    L: `D3:2=1 D3:2 | A2:2=4 D3:2=1`
  },
];
