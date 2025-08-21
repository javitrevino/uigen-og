return (
  <Box sx={{ height: '70vh', width: '90vw', display: 'flex', flexDirection: 'column', bgcolor: '#f1f1f1' }}>
    {/* Back Button */}
    <IconButton
      sx={{
        top: 16,
        left: 16,
        color: '#2c2c2c',
        bgcolor: 'black',
        color: 'white',
        zIndex: 1,
        maxWidth: '40px',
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

    {/* Main Content Area */}
    <Box sx={{ flex: 1, p: 3, position: 'relative' }}>
      {/* Central Node */}
      <Paper
        elevation={3}
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 200,
          height: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#2c2c2c',
          color: '#ffffff',
          borderRadius: 2,
        }}
      >
        <Typography variant="h6">Main Idea</Typography>
      </Paper>

      {['top', 'right', 'bottom', 'left'].map((position, index) => (
        <Paper
          key={position}
          elevation={2}
          sx={{
            position: 'absolute',
            width: 150,
            height: 80,
            bgcolor: '#404040',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1,
            ...(position === 'top' && { top: '10%', left: '50%', transform: 'translateX(-50%)' }),
            ...(position === 'right' && { top: '50%', right: '10%', transform: 'translateY(-50%)' }),
            ...(position === 'bottom' && { bottom: '10%', left: '50%', transform: 'translateX(-50%)' }),
            ...(position === 'left' && { top: '50%', left: '10%', transform: 'translateY(-50%)' }),
          }}
        >
          <Typography>Idea {index + 1}</Typography>
        </Paper>
      ))}
    </Box>

    {/* Bottom Action Bar */}
    <Paper
      elevation={4}
      sx={{
        p: 2,
        bgcolor: '#1a1a1a',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
      }}
    >
      <IconButton sx={{ color: '#ffffff' }}>
        <AddCircleIcon />
      </IconButton>
      <IconButton sx={{ color: '#ffffff' }}>
        <DeleteIcon />
      </IconButton>
      <IconButton sx={{ color: '#ffffff' }}>
        <EditIcon />
      </IconButton>
      <IconButton sx={{ color: '#ffffff' }}>
        <ShareIcon />
      </IconButton>
      <IconButton sx={{ color: '#ffffff' }}>
        <SaveIcon />
      </IconButton>
    </Paper>
  </Box>
);
