import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Elementary';
const TEST_UNIT = '1';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. My computer _____ Japanese.'], options: ['it’s', 'are', 'is'], correct: 2, explanation: '"Is" is the correct verb "to be" for a singular noun ("My computer"). "It\'s" repeats the subject unnecessarily.' },
        { id: 'g2', text: ['2. My name _____ Kristof.'], options: ['am', 'is', 'are'], correct: 1, explanation: '"Is" pairs with the singular subject "My name". "Am" is only used with the pronoun "I".' },
        { id: 'g3', text: ['3. They _____ from Argentina. They’re from Spain.'], options: ['not are', 'aren’t', 'isn’t'], correct: 1, explanation: '"Aren\'t" is the correct negative contraction of "are not", which pairs with the plural subject "They".' },
        { id: 'g4', text: ['4. John is the director. That’s_____ room.'], options: ['her', 'his', 'he'], correct: 1, explanation: '"His" is the possessive adjective used for a male ("John"). "Her" is for a female, and "he" is a subject pronoun.' },
        { id: 'g5', text: ['5. Frankie and Armando are in Class 7. _____ teacher is Julia.'], options: ['They’re', 'His', 'Their'], correct: 2, explanation: '"Their" is the possessive adjective used for plural subjects ("Frankie and Armando").' },
        { id: 'g6', text: ['6. Annie is a student. _____’s in Class 2.'], options: ['He', 'She', 'It'], correct: 1, explanation: '"She" is the correct subject pronoun to refer to a female person ("Annie").' },
        { id: 'g7', text: ['7. My teacher’s Scottish. ______ from Glasgow.'], options: ['He’s', 'It’s', 'He'], correct: 0, explanation: '"He\'s" is the contraction of "He is", which provides both the subject and the verb needed to complete the sentence.' },
        { id: 'g8', text: ['8. _____ are you from?'], options: ['Where', 'Were', 'How'], correct: 0, explanation: '"Where" is the question word used to ask about a place or origin.' },
        { id: 'g9', text: ['9. They aren’t French. They _____ Swiss.'], options: ['be', '’re', 'is'], correct: 1, explanation: '"\'re" is the correct contraction of "are", which pairs with the plural subject "They".' },
        { id: 'g10', text: ['10. A What’s _____ name?', 'B I’m Sophia.'], options: ['your', 'you', 'her'], correct: 0, explanation: '"Your" is the possessive adjective used when asking someone directly about themselves. The answer "I\'m Sophia" confirms she is being spoken to directly.' },
        { id: 'g11', text: ['11. A Are you Chinese?', 'B _____.'], options: ['Yes, I’m', 'No, I not', 'Yes, I am'], correct: 2, explanation: '"Yes, I am" is the correct short answer format. We do not use contractions in positive short answers, so "Yes, I\'m" is wrong.' },
        { id: 'g12', text: ['12. This is my girlfriend. _____ name is Ferah.'], options: ['Your', 'Her', 'His'], correct: 1, explanation: '"Her" is the possessive adjective used for a female ("girlfriend").' },
        { id: 'g13', text: ['13. A Are they English?', 'B Yes, they _____.'], options: ['are', 'is', '’re'], correct: 0, explanation: '"Are" is the correct verb for "they". Positive short answers cannot end with a contraction, so "\'re" is incorrect here.' },
        { id: 'g14', text: ['14. Hello. _____’m Sabrina.'], options: ['I', 'Her', 'They'], correct: 0, explanation: '"I" is the only pronoun that pairs with "am" (contracted to "\'m").' },
        { id: 'g15', text: ['15. How _____ you?'], options: ['be', 'is', 'are'], correct: 2, explanation: '"Are" is the correct form of the verb "to be" to use with the pronoun "you".' },
        { id: 'g16', text: ['16. Where _____ your parents from?'], options: ['is', 'are', 'they'], correct: 1, explanation: '"Are" is used because the subject "your parents" is plural.' },
        { id: 'g17', text: ['17. He’s from Egypt. _____ name’s Mahmoud.'], options: ['His', 'He', 'Has'], correct: 0, explanation: '"His" is the possessive adjective used to refer to something belonging to a male ("He").' },
        { id: 'g18', text: ['18. We’re new students. _____ names are Marina and Ariel.'], options: ['Ours', 'We', 'Our'], correct: 2, explanation: '"Our" is the possessive adjective for "we" and must be followed by a noun ("names").' },
        { id: 'g19', text: ['19. He _____ in Class 3.'], options: ['are', 'is', 'be'], correct: 1, explanation: '"Is" pairs with the singular third-person pronoun "He".' },
        { id: 'g20', text: ['20. _____’s your name?'], options: ['How', 'What', 'Is'], correct: 1, explanation: '"What" is the question word used to ask for specific information like a name.' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a What is the missing word? Tick (✓) A, B, or C.\nb Tick (✓) A, B, or C to complete the greetings.\nc Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. fourteen, _____, twelve, eleven.'], options: ['thirteen', 'ten', 'fifteen'], correct: 0, explanation: 'The numbers are counting down by one, so "thirteen" comes between fourteen and twelve.' },
        { id: 'v2', text: ['2. Scotland – Scottish; _____ – Hungarian.'], options: ['Hungary', 'Hungaria', 'Hungarey'], correct: 0, explanation: '"Hungary" is the correct spelling for the country name corresponding to the nationality "Hungarian".' },
        { id: 'v3', text: ['3. Tuesday, _____, Thursday.'], options: ['Friday', 'Monday', 'Wednesday'], correct: 2, explanation: '"Wednesday" is the day of the week that falls between Tuesday and Thursday.' },
        { id: 'v4', text: ['4. Africa – African; Europe – _____.'], options: ['Europan', 'European', 'Europeen'], correct: 1, explanation: '"European" is the correct spelling for the adjective related to Europe.' },
        { id: 'v5', text: ['5. one, _____, three, four.'], options: ['zero', 'four', 'two'], correct: 2, explanation: 'The numbers are counting up by one, so "two" comes between one and three.' },
        { id: 'v6', text: ['6. _____. See you on Friday.'], options: ['Hello', 'Bye', 'Hi'], correct: 1, explanation: '"Bye" is a farewell, which matches the follow-up phrase "See you on Friday".' },
        { id: 'v7', text: ['7. _____, I’m Rosemary.'], options: ['Hi', 'Bye', 'Please'], correct: 0, explanation: '"Hi" is a greeting used when introducing yourself to someone new.' },
        { id: 'v8', text: ['8. A I’m Dani.', 'B Nice to _____ you.'], options: ['meet', 'met', 'seeing'], correct: 0, explanation: '"Nice to meet you" is the standard fixed expression used when being introduced to someone.' },
        { id: 'v9', text: ['9. A How are you?', 'B I’m fine, _____ you.'], options: ['thanks', 'hello', 'thank'], correct: 0, explanation: '"Thanks" is the correct plural noun form used to express gratitude in everyday conversation.' },
        { id: 'v10', text: ['10. A _____ are you?', 'B Fine, thanks.'], options: ['Where', 'How', 'What'], correct: 1, explanation: '"How are you?" is the standard question for asking about someone\'s well-being. The response "Fine" confirms this meaning.' },
        { id: 'v11', text: ['11. A How do you _____ your name?', 'B R-A-Q-U-E-L.'], options: ['speak', 'spell', 'spelling'], correct: 1, explanation: '"Spell" is the verb meaning to say or write the letters of a word in order. The response is a series of spelled-out letters.' },
        { id: 'v12', text: ['12. Turn _____ your mobile phone.'], options: ['open', 'off', 'out'], correct: 1, explanation: '"Turn off" is the phrasal verb used to describe shutting down an electronic device like a phone.' },
        { id: 'v13', text: ['13. _____ at the board, please.'], options: ['Look', 'Listen', 'Go'], correct: 0, explanation: '"Look" takes the preposition "at", making it the correct verb to direct someone\'s visual attention to a board.' },
        { id: 'v14', text: ['14. See you _____ Monday.'], options: ['in', 'on', 'to'], correct: 1, explanation: 'We always use the preposition "on" with days of the week.' },
        { id: 'v15', text: ['15. Please _____ talking!'], options: ['don’t', 'speak', 'stop'], correct: 2, explanation: '"Stop" is an imperative verb that can be followed by a gerund ("talking") to tell someone to cease an action.' },
        { id: 'v16', text: ['16. Can you open the _____?'], options: ['picture', 'window', 'chair'], correct: 1, explanation: 'A "window" is the only physical object in the list that can be opened or closed.' },
        { id: 'v17', text: ['17. A What’s the capital of Mexico?', 'B I don’t _____.'], options: ['know', 'sure', 'think'], correct: 0, explanation: '"Know" is the correct verb to express a lack of factual information. We say "I\'m not sure", not "I don\'t sure".' },
        { id: 'v18', text: ['18. Sit on your _____.'], options: ['chair', 'wall', 'door'], correct: 0, explanation: 'A "chair" is the piece of furniture designed for a person to sit on.' },
        { id: 'v19', text: ['19. _____ the text on page 16.'], options: ['Go', 'Listen', 'Read'], correct: 2, explanation: 'You "read" a text. You would "listen" to an audio recording, and you would "go" to a page.' },
        { id: 'v20', text: ['20. Sorry, _____ repeat that, please?'], options: ['do you', 'are you', 'can you'], correct: 2, explanation: '"Can you" is the standard modal phrase used to politely request that someone do an action.' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word or letter has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word or letter has a different sound?'], options: ['P', 'I', 'T'], correct: 1, explanation: '"I" is pronounced /aɪ/. The letters "P" and "T" both rhyme, sharing the long /iː/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['two', 'boot', 'cl<b>o</b>se'], correct: 2, explanation: '"Close" has an /əʊ/ sound (like "oh"). "Two" and "boot" share the long /uː/ sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['<b>a</b>m', 'th<b>a</b>nks', 'c<b>a</b>r'], correct: 2, explanation: '"Car" has the long /ɑː/ sound. "Am" and "thanks" both share the short /æ/ sound.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['th<b>ey</b>', 'w<b>e</b>ll', 'v<b>e</b>ry'], correct: 0, explanation: '"They" has the /eɪ/ sound. "Well" and "very" both share the short /e/ vowel sound.' },
        { id: 'p5', text: ['5. Which letter has a different sound?'], options: ['D', 'J', 'G'], correct: 1, explanation: '"J" is pronounced /dʒeɪ/ (rhyming with "say"). "D" and "G" both rhyme, sharing the long /iː/ sound.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['<b>SAT</b>|ur|day', 'Sat|<b>UR</b>|day', 'Sat|ur|<b>DAY</b>'], correct: 0, explanation: '"Saturday" is stressed on the first syllable (SAT-ur-day). The other options place the stress incorrectly.' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['<b>SWIT</b>|zer|land', 'Swit|<b>ZER</b>|land', 'Swit|zer|<b>LAND</b>'], correct: 0, explanation: '"Switzerland" is stressed on the first syllable (SWIT-zer-land). Putting the stress on the middle or end is incorrect.' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>MU</b>|se|um', 'mu|<b>SE</b>|um', 'mu|se|<b>UM</b>'], correct: 1, explanation: '"Museum" is stressed on the second syllable (mu-SE-um). Stressing the first or last syllable is a common mistake.' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>AUS</b>|tra|lia', 'Aus|<b>TRA</b>|lia', 'Aus|tra|<b>LIA</b>'], correct: 1, explanation: '"Australia" is stressed on the second syllable (Aus-TRA-lia). The other options place the stress incorrectly.' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['<b>JAP</b>|a|nese', 'Jap|<b>A</b>|nese', 'Jap|a|<b>NESE</b>'], correct: 2, explanation: '"Japanese" is stressed on the third syllable (Jap-a-NESE). Words ending in "-ese" generally take the stress on that final syllable.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}