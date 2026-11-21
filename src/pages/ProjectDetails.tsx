import "../styles/project-details.css"

export function ProjectDetails() {
  return (
    <div className={"wrapper"}>
        <p>Project Details</p>
        <p>Start Date</p>
        <div className="flex justify-between">
            <h1>Title</h1>
            <h1>Owner</h1>
        </div>
        <p>Status</p>
        <hr/>
        <p>Description</p>
    </div>
  )
}