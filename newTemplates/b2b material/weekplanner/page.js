return (
  <Box
    sx={{
      p: 4,
      bgcolor: '#f5f5f5',
      borderRadius: 2,
      height: '80vh',
      width: '90vw',
    }}
  >
    {/* Header Container */}
    <Box 
      sx={{ 
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        mb: 4
      }}
    >
      <IconButton
        sx={{
          bgcolor: 'black',
          color: 'white',
          width: '40px',
          height: '40px',
          '&:hover': {
            bgcolor: 'darkgrey',
          },
        }}
      >
        <UILink href="home">
          <ArrowBackIcon />
        </UILink>
      </IconButton>
      <Typography
        variant="h5"
        sx={{
          color: '#000000',
          fontWeight: 600,
        }}
      >
        Weekly Planner
      </Typography>
    </Box>

    {/* Rest of your existing code... */}  
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 2,
          mb: 4,
        }}
      >
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: 'black',
            color: 'white',
          }}
        >
          New Task
        </Button>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          sx={{
            backgroundColor: 'black',
            color: 'white',
          }}
        >
          Save Week
        </Button>
      </Box>
  
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '15%' }}>Day</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Tasks</TableCell>
              <TableCell sx={{ fontWeight: 'bold', width: '15%' }}>Priority</TableCell>
              <TableCell sx={{ fontWeight: 'bold', width: '10%' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => (
              <TableRow key={day}>
                <TableCell>{day}</TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    Sample task description
                  </Typography>
                </TableCell>
                <TableCell>High</TableCell>
                <TableCell>
                  <IconButton size="small">
                    <EditIcon />
                  </IconButton>
                  <IconButton size="small">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
  
      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Quick Notes
              </Typography>
              <Paper
                sx={{
                  p: 2,
                  bgcolor: '#ffffff',
                  minHeight: 100,
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Add your weekly notes here...
                </Typography>
              </Paper>
            </CardContent>
          </Card>
        </Grid>
  
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                Weekly Goals
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {['Goal 1', 'Goal 2', 'Goal 3'].map((goal, index) => (
                  <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Checkbox color="default" />
                    <Typography variant="body2">{goal}</Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
  