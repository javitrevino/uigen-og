<Wireframe>
  <Heading size="medium">My Overview</Heading>
  <Section>
    <UIButton startIcon={<ContentCopyIcon />}>Clone</UIButton>
    <UIButton startIcon={<DeleteIcon />}>Delete</UIButton>
    <UIButton startIcon={<AddIcon />}>Add Item </UIButton>
  </Section>
  <UITable
    columns={[
      { field: 'project', header: 'Project' },
      { field: 'status', header: 'Status' },
      { field: 'progress', header: 'Progress' },
    ]}
    data={[
      {
        project: 'Website Redesign',
        status: 'Active',
        progress: '75%',
      },
      {
        project: 'Mobile App',
        status: 'Planning',
        progress: '20%',
      },
      {
        project: 'Database Migration',
        status: 'On Hold',
        progress: '45%',
      },
    ]}
    // Optional props
    showCheckbox={true}
    size="small"
    checkboxColor="success"
  />
  <UIGrid>
    <UICard
      title="Plan your week"
      description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
      action={
        <UILink href="week-planner">
          <UIButton>Start Now</UIButton>
        </UILink>
      }
    />

    <UICard
      title="Create a board"
      description="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      action={
        <UILink href="brainstorming-board">
          <UIButton>Start Now</UIButton>
        </UILink>
      }
    />

    <UICard title="Check Your Metrics" description="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." action={<UIButton>Start Now</UIButton>} />
  </UIGrid>
</Wireframe>;
