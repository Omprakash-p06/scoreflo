# ScoreFlo

A semester grade planner for students at M S Ramaiah Institute of Technology. Enter your internal marks and credits to see what you need on the semester-end exam (SEE), or try an exam score to see how it changes your SGPA.

## Plan a semester

1. Choose **Add subject** and enter the subject name, credits, and internal marks out of 50. Choose a target grade if you have one. Use **Add & Next** to enter several subjects in one sitting.
2. In **Grade Planner**, choose **Required SEE** to see the exam marks needed for each target grade. **Suggest Grades** shows possible combinations near your desired SGPA.
3. In **SEE Simulator**, enter an expected exam mark for each subject. The total and credit-weighted SGPA update as you type.

Your subject list is saved in the current browser. Simulated exam scores are temporary. **Exam planner** uses the same subjects to estimate study time from your first exam date and daily study hours.

## On a phone

<p>
  <img src="docs/images/mobile-calculator.png" width="260" alt="Dark SGPA worksheet with a subject card, 40 internal marks and an A+ target">
  <img src="docs/images/mobile-simulator.png" width="260" alt="Dark SEE simulator showing 80 exam marks and a calculated SGPA of 9.00">
  <img src="docs/images/dark-planner.png" width="260" alt="Dark exam planner with a first exam date, 6 daily study hours and a generated schedule">
</p>

The screenshots show the production build at a 390 × 844 browser viewport. In this example, Engineering Mathematics carries three credits. Its 80/100 exam score contributes 40 marks. Added to 40/50 in internals, that gives 80/100 overall, an A+ and a single-subject SGPA of 9.00.

## Themes

ScoreFlo opens in a dark worksheet palette. The sun/moon button in the header switches to the light paper palette, and the choice is remembered on the device. Both themes share the same layout, typography and grade colours.

<p>
  <img src="docs/images/mobile-calculator-light.png" width="260" alt="Light SGPA worksheet with the same subject card in the paper palette">
</p>

## Ramaiah grading

SGPA is the sum of each subject’s credits multiplied by its grade points, divided by the total credits counted. One-credit subjects take SEE marks out of 50 directly. For other subjects, the simulator divides the SEE score out of 100 by two and rounds to the nearest whole mark.

| Total marks | Grade | Points |
| --- | --- | ---: |
| 90–100 | O | 10 |
| 80–89 | A+ | 9 |
| 70–79 | A | 8 |
| 60–69 | B+ | 7 |
| 55–59 | B | 6 |
| 50–54 | C | 5 |
| 40–49 | P | 4 |
| 0–39 | F | 0 |

## Local development

Use Node.js 22 and npm. From the repository root, run the following commands to install dependencies and start Vite.

```sh
npm ci
npm run dev
```

To check the production version, run `npm run build` and then `npm run preview`. The build writes the React app and its service worker to `dist/`.
