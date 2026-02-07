import { Box, Typography, Chip } from '@mui/material';
import type { Paper } from '../../types';

interface PaperCardProps {
  paper: Paper;
  onClick?: () => void;
}

const PaperCard = ({ paper, onClick }: PaperCardProps) => {
  // Generate a placeholder gradient based on research domain
  const getDomainColor = (domain: string) => {
    const colors: { [key: string]: string } = {
      'Computer Science': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'Mathematics': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'Physics': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'Biology': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'Chemistry': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'Engineering': 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      'Medicine': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'Other': 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    };
    return colors[domain] || colors['Other'];
  };

  return (
    <Box
      className="paper-card-wrapper"
      onClick={onClick}
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: '2/3',
        borderRadius: 2,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'scale(1.05) translateY(-8px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.3)',
          zIndex: 10,
          '& .glossy-overlay': {
            opacity: 1,
            backgroundPosition: '100% 100%',
          },
          '& .glossy-sweep': {
            left: '100%',
          },
        },
      }}
    >
      {/* Card Image/Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: getDomainColor(paper.researchDomain),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
            zIndex: 1,
          },
        }}
      >
        {/* Domain Icon/Initial */}
        <Typography
          variant="h3"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            opacity: 0.3,
            zIndex: 0,
          }}
        >
          {paper.researchDomain.charAt(0)}
        </Typography>
      </Box>

      {/* Glossy Overlay - Animated on Hover */}
      <Box
        className="glossy-overlay"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.1) 100%)',
          backgroundSize: '200% 200%',
          backgroundPosition: '-100% -100%',
          opacity: 0,
          transition: 'opacity 0.3s ease, background-position 0.6s ease',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Content Overlay */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          p: 2,
          zIndex: 3,
          background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)',
        }}
      >
        <Typography
          variant="h6"
          sx={{
            color: 'white',
            fontWeight: 'bold',
            mb: 1,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            lineHeight: 1.3,
          }}
        >
          {paper.paperTitle}
        </Typography>
        
        <Typography
          variant="body2"
          sx={{
            color: 'rgba(255,255,255,0.8)',
            mb: 1.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {paper.firstAuthorName}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip
            label={paper.readingStage}
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontSize: '0.7rem',
              height: 20,
            }}
          />
          <Chip
            label={`${paper.citationCount} citations`}
            size="small"
            sx={{
              bgcolor: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontSize: '0.7rem',
              height: 20,
            }}
          />
        </Box>
      </Box>

      {/* Hover Glossy Effect Animation */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
          transition: 'left 0.5s ease',
          zIndex: 4,
          pointerEvents: 'none',
        }}
        className="glossy-sweep"
      />
    </Box>
  );
};

export default PaperCard;
