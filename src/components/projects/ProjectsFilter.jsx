const selectOptions = ['Web Application', 'Mobile Application'];

const ProjectsFilter = ({ value, setSelectProject }) => (
	<div className="category-field">
		<label className="sr-only" htmlFor="project-category">Filter by category</label>
		<select id="project-category" value={value} onChange={(event) => setSelectProject(event.target.value)}>
			<option value="">Select Project Type</option>
			{selectOptions.map((option) => <option key={option}>{option}</option>)}
		</select>
	</div>
);

export default ProjectsFilter;
