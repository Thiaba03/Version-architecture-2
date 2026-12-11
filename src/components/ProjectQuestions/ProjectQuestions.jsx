import { ChevronDown, Minus, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

const contactQuestions = [
  ["Que préparer pour un premier échange ?", "Indiquez le lieu, le type de projet, un délai ou un budget indicatif si vous en avez, et ce qui compte le plus pour vous."],
  ["Peut-on vous solliciter pour une rénovation ?", "Oui. Le studio travaille sur les bâtiments existants, les aménagements intérieurs et les nouvelles constructions."],
  ["Où voir des exemples de projets ?", <>La <Link to="/projets">galerie des projets</Link> présente des maisons, des lieux de travail et des concepts d’architecture.</>],
];

export default function ProjectQuestions({ className, questions = contactQuestions, chevron = false }) {
  return (
    <div className={className}>
      {questions.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            {chevron ? (
              <Icon icon={ChevronDown} />
            ) : (
              <>
                <Icon icon={Plus} size={16} />
                <Icon icon={Minus} size={16} />
              </>
            )}
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
