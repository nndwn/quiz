import { useId, useState } from "react";
import style from "./examQuestion.module.css";

export type AnswerLabel = "a" | "b" | "c" | "d" | "e";

export interface ExamQuestionProps {
    nomorSoal?: number;
    soal: string;
    pilihanA: string;
    pilihanB: string;
    pilihanC: string;
    pilihanD: string;
    pilihanE: string;
    onAnswerChange?: (answer: AnswerLabel) => void;
}

export default function ExamQuestion({
    nomorSoal = 1,
    soal,
    pilihanA,
    pilihanB,
    pilihanC,
    pilihanD,
    pilihanE,
    onAnswerChange,
}: ExamQuestionProps) {
    const [selectedAnswer, setSelectedAnswer] = useState<AnswerLabel | null>(null);
    const questionId = useId();
    const choices: { label: AnswerLabel; text: string }[] = [
        { label: "a", text: pilihanA },
        { label: "b", text: pilihanB },
        { label: "c", text: pilihanC },
        { label: "d", text: pilihanD },
        { label: "e", text: pilihanE },
    ];

    function selectAnswer(answer: AnswerLabel) {
        setSelectedAnswer(answer);
        onAnswerChange?.(answer);
    }

    return (
        <article className={style.card}>
            <header className={style.header}>
                <span className={style.questionNumber} aria-hidden="true">
                    {String(nomorSoal).padStart(2, "0")}
                </span>
                <div>
                    <p className={style.eyebrow}>Pertanyaan</p>
                    <p className={style.instruction}>Pilih satu jawaban yang paling tepat</p>
                </div>
            </header>

            <h2 className={style.question}>{soal}</h2>

            <fieldset className={style.choices}>
                <legend className={style.visuallyHidden}>Pilihan jawaban</legend>
                {choices.map(({ label, text }) => {
                    const inputId = `${questionId}-${label}`;

                    return (
                        <label
                            className={`${style.choice} ${selectedAnswer === label ? style.choiceSelected : ""}`}
                            htmlFor={inputId}
                            key={label}
                        >
                            <input
                                className={style.visuallyHidden}
                                type="radio"
                                id={inputId}
                                name={questionId}
                                value={label}
                                checked={selectedAnswer === label}
                                onChange={() => selectAnswer(label)}
                            />
                            <span className={style.choiceLabel} aria-hidden="true">
    {label}
</span>
                            <span className={style.choiceText}>{text}</span>
                        </label>
                    );
                })}
            </fieldset>

        </article>
    );
}