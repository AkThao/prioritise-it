import "./App.css";
import { useState } from "react";

function App() {
    const [priorities, setPriorities] = useState([
        { task: "", isComplete: false },
        { task: "", isComplete: false },
        { task: "", isComplete: false }
    ]);

    const handleUpdatePriorities = ({ target: { name, value } }) => {
        const newPriorities = priorities.map((p, idx) => {
            if (idx == name) {
                return { task: value, isComplete: p.isComplete };
            } else {
                return p;
            }
        });
        setPriorities(newPriorities);
    };

    const handleCompleteTask = i => {
        const newPriorities = priorities.map((p, idx) => {
            if (idx === i) {
                return { task: p.task, isComplete: !p.isComplete };
            } else {
                return p;
            }
        });
        setPriorities(newPriorities);
    };

    return (
        <div className="App">
            <h1>Prioritise It!</h1>
            <div className="QuoteSection">
                <blockquote className="InspirationalQuote">
                    "If you have more than three priorities, you have no
                    priorities."
                </blockquote>
                <p className="InspirationalQuoteAttrib">
                    - Jim Collins, <cite>Good to Great</cite>
                </p>
            </div>
            <p className="PrioritiesSubtitle">
                What are your three priorities for today?
            </p>
            <div>
                {priorities.map((p, idx) => {
                    return (
                        <div key={idx} className="PriorityItem">
                            <input
                                name={idx}
                                className={`PriorityItemInput ${p.isComplete
                                    ? "PriorityItemInputComplete"
                                    : null}`}
                                value={p.task}
                                onChange={handleUpdatePriorities}
                                disabled={p.isComplete}
                            />
                            <button
                                className="PriorityItemButton"
                                onClick={() => handleCompleteTask(idx)}
                            >
                                ✓
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default App;
