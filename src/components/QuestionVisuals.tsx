import { VisualId } from '../types/quiz';

interface QuestionVisualsProps {
  visual: VisualId;
}

export function QuestionVisuals({ visual }: QuestionVisualsProps) {
  switch (visual) {
    case 'exam2023_fig1':
      return (
        <div
          dir="ltr"
          className="rounded-lg border border-slate-300 bg-white p-4 sm:p-5 space-y-4 text-left text-slate-900"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-2">
            <span className="font-mono font-medium">Figure 1</span>
            <span>Web Development Exam · Nov 14, 2023</span>
          </div>

          {/* Part A */}
          <div className="flex items-center gap-3">
            <span className="text-2xl font-bold tracking-tight font-serif">BIS</span>
            <span className="text-slate-400 text-sm">──────→</span>
            <span className="font-bold text-blue-700 font-mono text-sm">(A)</span>
          </div>

          {/* Part B */}
          <div
            className="relative p-3 text-xs leading-relaxed bg-slate-50"
            style={{
              border: '10px solid transparent',
              borderImage:
                'repeating-linear-gradient(45deg, #1e293b 0 6px, transparent 6px 12px) 10 round',
            }}
          >
            <p className="font-medium">
              The Bachelor of Business Administration degree with a major in Business Information
              Systems (BIS) prepares students for a variety of careers in corporate, industrial,
              governmental, and military establishments.
            </p>
            <div className="text-center font-bold text-blue-700 font-mono text-sm mt-1">(B)</div>
          </div>

          {/* Part C */}
          <div
            className="relative p-3 text-xs leading-relaxed bg-white"
            style={{
              border: '6px dotted #334155',
            }}
          >
            <p className="first-letter:text-2xl first-letter:italic first-letter:font-bold first-letter:mr-0.5 first-line:underline">
              Business information systems provide information that organizations use to manage
              themselves efficiently and effectively, typically using computer systems and
              technology. Primary components of business information systems include hardware,
              software, data, procedures (design, development, and documentation) and people.
            </p>
            <div className="text-center font-bold text-blue-700 font-mono text-sm mt-1">(C)</div>
          </div>

          {/* Part D */}
          <div
            className="relative p-3 text-xs leading-relaxed bg-slate-50"
            style={{
              border: '4px dashed #475569',
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-bold mb-1.5 text-sm">Career Opportunities:</p>
                <ul className="list-disc pl-5 space-y-0.5 text-[11px]">
                  <li>App Developer</li>
                  <li>Chief Information Officer</li>
                  <li>Health Information Officer</li>
                  <li>Information Security Analyst</li>
                  <li>Information Systems Analyst</li>
                </ul>
              </div>
              <span className="font-bold text-blue-700 font-mono text-sm">(D)</span>
            </div>
          </div>
        </div>
      );

    case 'exam2023_fig2':
      return (
        <div
          dir="ltr"
          className="rounded-lg border border-slate-300 bg-slate-900 text-slate-100 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-2 bg-slate-800 text-xs text-slate-300 border-b border-slate-700">
            <span className="font-mono font-medium">Figure 2</span>
            <span>File 1 & File 2</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-700">
            <div className="p-3 sm:p-4 overflow-x-auto thin-scroll">
              <div className="text-[11px] font-mono text-amber-300 mb-2">File 1. --------</div>
              <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-slate-100 whitespace-pre">{`<body>
  <div class="sec1">
    <h1 class="sec3"> BIS </h1>
    <p> Paragraph 1 </p>
    <p> Paragraph 2 </p>
  </div>
  <p> Paragraph 3 </p>
  <div id="sec2">
    <h2 class="sec3"> Faculty of Commerce </h2>
    <p> Paragraph 4 </p>
  </div>
  <p> Paragraph 5 </p>
  <p> Paragraph 6 </p>
</body>`}</pre>
            </div>
            <div className="p-3 sm:p-4 overflow-x-auto thin-scroll">
              <div className="text-[11px] font-mono text-sky-300 mb-2">File 2. --------</div>
              <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-slate-100 whitespace-pre">{`div.sec1>p {text-transform: uppercase;} (A)
div+p      {text-transform: uppercase;} (B)
div#sec2~p {text-transform: uppercase;} (C)
div>p      {text-transform: uppercase;} (D)
div p      {text-transform: uppercase;} (E)
body p     {text-transform: uppercase;} (F)
.sec3      {text-transform: uppercase;} (G)`}</pre>
            </div>
          </div>
        </div>
      );

    case 'dom_code':
      return (
        <div
          dir="ltr"
          className="rounded-lg bg-slate-900 text-slate-100 p-4 overflow-x-auto thin-scroll"
        >
          <pre className="text-xs font-mono leading-relaxed">{`<!DOCTYPE html>
<html>
  <head> <title> Page </title> </head>
  <body> <h1> BIS </h1> </body>
</html>`}</pre>
        </div>
      );

    case 'dom_trees':
      return (
        <div dir="ltr" className="space-y-3">
          <div className="rounded-lg bg-slate-900 text-slate-100 p-3.5 overflow-x-auto thin-scroll">
            <pre className="text-xs font-mono leading-relaxed">{`<!DOCTYPE html>
<html>
  <head> <title> Page </title> </head>
  <body> <h1> BIS </h1> </body>
</html>`}</pre>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center text-slate-900">
            {[
              {
                label: 'a)',
                svg: (
                  <svg viewBox="0 0 120 110" className="w-full h-24">
                    <rect x="34" y="4" width="52" height="16" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="15" fontSize="8" textAnchor="middle">Document</text>
                    <line x1="60" y1="20" x2="60" y2="28" stroke="#0f172a" />
                    <rect x="39" y="28" width="42" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="38" fontSize="8" textAnchor="middle">HTML</text>
                    <line x1="60" y1="43" x2="30" y2="52" stroke="#0f172a" />
                    <line x1="60" y1="43" x2="90" y2="52" stroke="#0f172a" />
                    <rect x="10" y="52" width="40" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="30" y="62" fontSize="8" textAnchor="middle">Head</text>
                    <rect x="70" y="52" width="40" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="90" y="62" fontSize="8" textAnchor="middle">Body</text>
                    <line x1="30" y1="66" x2="30" y2="73" stroke="#0f172a" />
                    <line x1="90" y1="66" x2="90" y2="73" stroke="#0f172a" />
                    <rect x="10" y="73" width="40" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="30" y="83" fontSize="8" textAnchor="middle">Title</text>
                    <rect x="70" y="73" width="40" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="90" y="83" fontSize="8" textAnchor="middle">h1</text>
                    <line x1="30" y1="87" x2="30" y2="93" stroke="#0f172a" />
                    <line x1="90" y1="87" x2="90" y2="93" stroke="#0f172a" />
                    <rect x="10" y="93" width="40" height="14" fill="#f1f5f9" stroke="#0f172a" />
                    <text x="30" y="103" fontSize="8" textAnchor="middle">Page</text>
                    <rect x="70" y="93" width="40" height="14" fill="#f1f5f9" stroke="#0f172a" />
                    <text x="90" y="103" fontSize="8" textAnchor="middle">BIS</text>
                  </svg>
                ),
              },
              {
                label: 'b)',
                svg: (
                  <svg viewBox="0 0 120 110" className="w-full h-24">
                    <rect x="34" y="4" width="52" height="16" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="15" fontSize="8" textAnchor="middle">Document</text>
                    <line x1="60" y1="20" x2="60" y2="28" stroke="#0f172a" />
                    <rect x="39" y="28" width="42" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="38" fontSize="8" textAnchor="middle">HTML</text>
                    <rect x="4" y="55" width="32" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="20" y="65" fontSize="7.5" textAnchor="middle">Title</text>
                    <rect x="44" y="55" width="32" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="65" fontSize="7.5" textAnchor="middle">Head</text>
                    <rect x="84" y="55" width="32" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="100" y="65" fontSize="7.5" textAnchor="middle">Page</text>
                    <rect x="4" y="82" width="32" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="20" y="92" fontSize="7.5" textAnchor="middle">h1</text>
                    <rect x="44" y="82" width="32" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="92" fontSize="7.5" textAnchor="middle">Body</text>
                    <rect x="84" y="82" width="32" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="100" y="92" fontSize="7.5" textAnchor="middle">BIS</text>
                  </svg>
                ),
              },
              {
                label: 'c)',
                svg: (
                  <svg viewBox="0 0 120 110" className="w-full h-24">
                    <rect x="34" y="4" width="52" height="16" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="15" fontSize="8" textAnchor="middle">Document</text>
                    <line x1="60" y1="20" x2="60" y2="28" stroke="#0f172a" />
                    <rect x="39" y="28" width="42" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="38" fontSize="8" textAnchor="middle">HTML</text>
                    <rect x="12" y="54" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="31" y="64" fontSize="8" textAnchor="middle">Head</text>
                    <rect x="70" y="54" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="89" y="64" fontSize="8" textAnchor="middle">Body</text>
                    <rect x="41" y="75" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="85" fontSize="8" textAnchor="middle">Title</text>
                    <line x1="60" y1="89" x2="60" y2="95" stroke="#0f172a" />
                    <rect x="41" y="95" width="38" height="13" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="104" fontSize="8" textAnchor="middle">h1</text>
                  </svg>
                ),
              },
              {
                label: 'd)',
                svg: (
                  <svg viewBox="0 0 120 110" className="w-full h-24">
                    <rect x="39" y="4" width="42" height="15" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="14" fontSize="8" textAnchor="middle">HTML</text>
                    <rect x="12" y="28" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="31" y="38" fontSize="8" textAnchor="middle">Head</text>
                    <rect x="70" y="28" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="89" y="38" fontSize="8" textAnchor="middle">Body</text>
                    <rect x="12" y="49" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="31" y="59" fontSize="8" textAnchor="middle">Title</text>
                    <rect x="70" y="49" width="38" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="89" y="59" fontSize="8" textAnchor="middle">h1</text>
                    <rect x="12" y="70" width="38" height="14" fill="#f1f5f9" stroke="#0f172a" />
                    <text x="31" y="80" fontSize="8" textAnchor="middle">Page</text>
                    <rect x="70" y="70" width="38" height="14" fill="#f1f5f9" stroke="#0f172a" />
                    <text x="89" y="80" fontSize="8" textAnchor="middle">BIS</text>
                    <rect x="34" y="92" width="52" height="14" fill="#fff" stroke="#0f172a" />
                    <text x="60" y="102" fontSize="8" textAnchor="middle">Document</text>
                  </svg>
                ),
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-slate-200 bg-white p-2 flex flex-col items-center"
              >
                <span className="text-xs font-semibold text-slate-700 mb-1">{item.label}</span>
                {item.svg}
              </div>
            ))}
          </div>
        </div>
      );

    case 'box_borders':
      return (
        <div dir="ltr" className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-slate-900">
          {[
            { label: 'a)', h1: 'border-2 border-slate-900', h2: 'border-2 border-slate-900' },
            { label: 'b)', h1: 'border-0', h2: 'border-0' },
            { label: 'c)', h1: 'border-2 border-dashed border-slate-900', h2: 'border-2 border-dashed border-slate-900' },
            { label: 'd)', h1: 'border-2 border-slate-900', h2: 'border-0' },
          ].map((opt) => (
            <div
              key={opt.label}
              className="rounded-lg border border-slate-300 bg-white p-3 space-y-2 text-left"
            >
              <span className="text-xs font-bold text-slate-700">{opt.label}</span>
              <div className={`px-2 py-1 text-sm font-bold ${opt.h1}`}>BIS</div>
              <div className={`px-2 py-0.5 text-xs font-semibold ${opt.h2}`}>BIS</div>
            </div>
          ))}
        </div>
      );

    case 'img_border_5px':
      return (
        <div dir="ltr" className="grid grid-cols-3 gap-3 text-center text-slate-900">
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-slate-700">a)</span>
            <div className="w-16 h-16 border-2 border-dashed border-slate-900 flex items-center justify-center text-[10px] font-mono bg-white">
              1.jpg
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-slate-700">b)</span>
            <div className="w-16 h-16 border-[5px] border-solid border-slate-900 flex items-center justify-center text-[10px] font-mono bg-white">
              1.jpg
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 flex flex-col items-center gap-2">
            <span className="text-xs font-bold text-slate-700">c)</span>
            <div className="w-16 h-16 flex items-center justify-center text-[10px] font-mono bg-white border border-slate-100">
              1.jpg
            </div>
          </div>
        </div>
      );

    case 'img_border_10px':
      return (
        <div dir="ltr" className="flex items-center justify-center p-4 bg-slate-50 rounded-lg border border-slate-200">
          <div className="w-40 h-28 bg-red-700 text-white flex flex-col items-center justify-center border-[10px] border-black font-semibold text-xs tracking-wide">
            <span>alahly.jpeg</span>
            <span className="text-[10px] text-red-100 mt-1">10px solid black border</span>
          </div>
        </div>
      );

    case 'reg_table':
      return (
        <div dir="ltr" className="overflow-x-auto">
          <table className="w-full max-w-md border-collapse text-xs sm:text-sm bg-white text-slate-900 border border-slate-400">
            <thead>
              <tr className="bg-slate-100">
                <th className="border border-slate-400 px-3 py-1.5 text-left font-bold">Name</th>
                <th className="border border-slate-400 px-3 py-1.5 text-left font-bold">Department</th>
                <th className="border border-slate-400 px-3 py-1.5 text-left font-bold">University</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-400 px-3 py-1.5">Ahmed</td>
                <td className="border border-slate-400 px-3 py-1.5">Information system</td>
                <td className="border border-slate-400 px-3 py-1.5">Cairo</td>
              </tr>
              <tr>
                <td className="border border-slate-400 px-3 py-1.5">Mohamed</td>
                <td className="border border-slate-400 px-3 py-1.5">Information Technology</td>
                <td className="border border-slate-400 px-3 py-1.5">Tanta</td>
              </tr>
              <tr>
                <td className="border border-slate-400 px-3 py-1.5">Sara</td>
                <td className="border border-slate-400 px-3 py-1.5">Computer science</td>
                <td className="border border-slate-400 px-3 py-1.5">Mansoura</td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    case 'display_btn_ui':
      return (
        <div
          dir="ltr"
          className="max-w-sm rounded-lg border-2 border-slate-700 bg-white text-slate-900 p-4 space-y-3 text-left"
        >
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">Message:</span>
            <div className="flex-1 h-7 border border-slate-400 bg-slate-50 rounded-sm" />
          </div>
          <div className="flex justify-center">
            <span className="px-5 py-1 border border-slate-500 bg-slate-100 rounded text-xs font-medium">
              Display
            </span>
          </div>
        </div>
      );

    case 'alert_btn_ui':
      return (
        <div
          dir="ltr"
          className="max-w-sm rounded-lg border-2 border-slate-700 bg-white text-slate-900 p-4 space-y-3 text-left"
        >
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">Message:</span>
            <div className="flex-1 px-2 py-1 border border-slate-400 bg-slate-50 rounded-sm text-xs font-mono">
              BIS Exam
            </div>
          </div>
          <div className="flex justify-center">
            <span className="px-5 py-1 border border-slate-500 bg-slate-100 rounded text-xs font-medium">
              Submit
            </span>
          </div>
        </div>
      );

    case 'key_presses_ui':
      return (
        <div
          dir="ltr"
          className="max-w-sm rounded-lg border border-slate-300 bg-white text-slate-900 p-4 space-y-2 text-sm text-left"
        >
          <div className="flex items-center gap-2">
            <span>your name</span>
            <span className="px-2 py-0.5 border border-slate-400 bg-slate-50 rounded-sm font-mono text-xs">
              mohammed
            </span>
          </div>
          <p className="text-slate-600 text-xs">
            key presses <span className="font-mono font-bold text-slate-900">?</span>
          </p>
        </div>
      );

    case 'my_d_css_ui':
      return (
        <div dir="ltr" className="max-w-sm rounded-lg border border-slate-300 bg-white text-slate-900 p-4 text-left">
          <p
            className="inline-block px-3 py-1 text-sm font-medium"
            style={{ color: 'blue', backgroundColor: 'green', border: '5px solid black' }}
          >
            key presses
          </p>
        </div>
      );

    case 'revise_alert_ui':
      return (
        <div
          dir="ltr"
          className="max-w-sm rounded-lg border border-slate-300 bg-white text-slate-900 p-4 space-y-2 text-xs text-left"
        >
          <div className="flex items-center gap-2">
            <span>your message</span>
            <span className="px-2 py-0.5 border border-slate-400 bg-slate-50 font-mono">
              you must revise
            </span>
          </div>
          <span className="inline-block px-3 py-0.5 border border-slate-400 bg-slate-100 rounded-sm">
            ok
          </span>
        </div>
      );

    case 'form_welcome_ui':
      return (
        <div
          dir="ltr"
          className="rounded-lg border border-slate-300 bg-slate-900 text-slate-100 overflow-hidden"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-700">
            <div className="p-3 sm:p-4 overflow-x-auto thin-scroll">
              <div className="text-[11px] font-mono text-amber-300 mb-1.5">welcome.php</div>
              <pre className="text-[11px] font-mono leading-relaxed">{`<html>
<body>
  (7) <?(8) echo (9)["(10)"]; ?> <br>
  Your email address is:
  <?(8) echo (9)["(11)"]; ?>
</body>
</html>`}</pre>
            </div>
            <div className="p-3 sm:p-4 overflow-x-auto thin-scroll">
              <div className="text-[11px] font-mono text-sky-300 mb-1.5">form.html</div>
              <pre className="text-[11px] font-mono leading-relaxed">{`<html>
<body>
  <(1) action="(2)" method="get">
    Name: <(3) type="(4)" name="box1"> <(6)>
    E-mail: <(3) type="(4)" name="box2"> <(6)>
    <(3) type="(5)">
  </(1)>
</body>
</html>`}</pre>
            </div>
          </div>
          <div className="bg-slate-800 px-4 py-2.5 text-[11px] text-slate-200 border-t border-slate-700 flex flex-wrap justify-between gap-2">
            <span>Output after submitting:</span>
            <span className="font-mono text-emerald-300">
              Welcome John · Your email address is john.doe@example.com
            </span>
          </div>
        </div>
      );

    case 'select_dropdown_ui':
      return (
        <div dir="ltr" className="inline-flex items-center px-3 py-1.5 rounded border border-slate-400 bg-white text-xs text-slate-800 gap-4">
          <span>Select Your Theme</span>
          <span className="text-slate-500">▾</span>
        </div>
      );

    case 'checkbox_ui':
      return (
        <div dir="ltr" className="inline-flex items-center px-3 py-1.5 rounded border border-slate-200 bg-slate-50 text-xs text-slate-800 gap-2">
          <span className="inline-flex w-3.5 h-3.5 border border-slate-600 bg-white items-center justify-center text-[10px] font-bold">
            ✓
          </span>
          <span>Send Me Spam!</span>
        </div>
      );

    default:
      return null;
  }
}
