import { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  CircularProgress,
} from '@mui/material';
import { apiClient } from '../lib/api';
import type { User, Paper, PaperFilters } from '../types';
import Header from '../components/common/Header';
import PaperListHeader from '../components/paper/PaperListHeader';
import PapersGrid from '../components/paper/PapersGrid';
import PaperPagination from '../components/paper/PaperPagination';

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [allPapers, setAllPapers] = useState<Paper[]>([]); // Store all papers from API
  const [loading, setLoading] = useState(true);
  const [papersLoading, setPapersLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<PaperFilters>({
    researchDomain: [],
    readingStage: [],
    impactScore: [],
    dateRange: 'All time',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPapers, setTotalPapers] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('auth_token');
      
      if (!token) {
        navigate('/signin');
        return;
      }

      try {
        const currentUser = await apiClient.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        // Token invalid, redirect to signin
        localStorage.removeItem('auth_token');
        navigate('/signin');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  useEffect(() => {
    const fetchPapers = async () => {
      if (!user) return;
      
      setPapersLoading(true);
      try {
        // Fetch with filters and pagination from backend
        const response = await apiClient.getPapers(filters, currentPage, pageSize);
        setAllPapers(response.papers);
        setTotalPages(response.totalPages);
        setTotalPapers(response.total);
      } catch (error) {
        console.error('Failed to fetch papers:', error);
      } finally {
        setPapersLoading(false);
      }
    };

    fetchPapers();
  }, [user, filters, currentPage]);


  const handlePaperClick = (paper: Paper) => {
    // Navigate to paper details page
    navigate(`/papers/${paper._id}`);
  };

  const handleAddPaperClick = () => {
    navigate('/add-paper');
  };

  // Client-side search filtering
  const filteredPapers = useMemo(() => {
    let filtered = [...allPapers];

    // Apply search query (client-side)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (paper) =>
          paper.paperTitle.toLowerCase().includes(query) ||
          paper.firstAuthorName.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [allPapers, searchQuery]);

  const handleFiltersChange = (newFilters: PaperFilters) => {
    setFilters(newFilters);
    setCurrentPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />

      <Container maxWidth="xl" sx={{ py: 4 }}>
        <PaperListHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onAddPaperClick={handleAddPaperClick}
          filters={filters}
          onFiltersChange={handleFiltersChange}
        />

        {/* My Papers Heading */}
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 3 }}>
          My Papers
        </Typography>

        {papersLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : filteredPapers.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {allPapers.length === 0 ? 'No papers yet' : 'No papers match your search or filters'}
            </Typography>
            {allPapers.length === 0 && (
              <>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Start by adding your first research paper
                </Typography>
                <Button variant="contained" onClick={handleAddPaperClick}>
                  Add Paper
                </Button>
              </>
            )}
            {allPapers.length > 0 && (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Try adjusting your search query or filters
              </Typography>
            )}
          </Box>
        ) : (
          <>
            <PapersGrid
              papers={filteredPapers}
              totalPapers={totalPapers}
              searchQuery={searchQuery}
              onPaperClick={handlePaperClick}
            />

            <PaperPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </Container>
    </Box>
  );
};

export default Home;
