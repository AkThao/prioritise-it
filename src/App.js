import "./App.css";
import { useState } from "react";

function App() {
    const [priorities, setPriorities] = useState(["", "", ""]);

    const handleUpdatePriorities = ({ target: { name, value } }) => {
        const newPriorities = priorities.map((p, idx) => {
            if (idx == name) {
                return value;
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
                    If you have more than three priorities, you have no
                    priorities.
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
                        <div className="PriorityItem">
                            <label className="PriorityItemLabel">
                                {idx}
                            </label>
                            <input
                                key={idx}
                                name={idx}
                                className="PriorityItemInput"
                                value={p}
                                onChange={handleUpdatePriorities}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default App;
