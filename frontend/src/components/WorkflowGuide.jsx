/**
 * @file WorkflowGuide.jsx
 * @overview Group account setup and AI experiments with preserved inputs and outputs.
 * @tableOfContents WorkflowGuide() — Render two workflow stages; WorkflowGroup() — Render accessible links.
 * @updated 2026-10-14 10:14 PDT | @author M. Ghazel
 * @submission AI DevSpecs App - Capstone Project: Software Development Bootcamp.
 */
const setup=[['account','Register or sign in','Email and password','Private authenticated session'],['projects','Create a project','Name, description, status','Saved project record'],['files','Upload source files or images','Supported text/code/document/image','Private stored files']];
const experiments=[['text-ai','Ask a standalone text question','Text prompt','Real LLM response'],['rag','Index for RAG and search source material','Uploaded text file, then question','Semantic-vector matches and source-grounded answer'],['vision','Extract image text (OCR)','Previously uploaded image','Recognized text and confidence'],['multimodal','Interpret an image with a VLM','Uploaded image and visual question','Image-grounded answer; optional indexed text context']];
/** Render one workflow stage.
 * @param {Object} props - Stage title, items, and starting number.
 * @returns {JSX.Element} Numbered workflow cards.
 * @notes Processing flow: enumerate stage items and link to existing section IDs. */
function WorkflowGroup({title,items,start}){return <section className="workflow-group"><h4>{title}</h4><ol className="workflow-steps" style={{counterReset:`flow ${start-1}`}}>{items.map(([id,label,input,output])=><li key={id}><a href={`#${id}`}>{label}</a><p><strong>Input:</strong> {input}</p><p><strong>Output:</strong> {output}</p></li>)}</ol></section>}
/** Render the application onboarding workflow.
 * @returns {JSX.Element} Two-stage navigable workflow.
 * @notes Processing flow: display setup, then AI experiments; retain source verification warning. */
export default function WorkflowGuide(){return <nav className="workflow-guide" aria-label="End-to-end application workflow"><h3>Start here: your engineering workflow</h3><p>Prepare your account and files, then choose the AI tool appropriate to your question.</p><WorkflowGroup title="Setup account, project and upload data" items={setup} start={1}/><WorkflowGroup title="Experiment with the tools" items={experiments} start={4}/></nav>}
