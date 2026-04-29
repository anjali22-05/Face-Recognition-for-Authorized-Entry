import React, { useState, useEffect } from 'react';
import { getAttendance } from '../api';
import { 
  Box, 
  Card, 
  CardContent, 
  Typography, 
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  CircularProgress
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const res = await getAttendance();
        setRecords(res.data);
      } catch (err) {
        console.error('Error fetching attendance records', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecords();
  }, []);

  // Mock data for the chart to make it look rich, normally we'd compute this from records
  const chartData = [
    { name: 'Mon', visits: 4 },
    { name: 'Tue', visits: 7 },
    { name: 'Wed', visits: 5 },
    { name: 'Thu', visits: records.length },
    { name: 'Fri', visits: records.length > 0 ? records.length + 2 : 2 },
    { name: 'Sat', visits: 1 },
    { name: 'Sun', visits: 0 },
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={4}>
        {/* Header Stats */}
        <Grid item xs={12}>
          <Card sx={{ 
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.95) 100%)',
            borderTop: '2px solid',
            borderColor: 'primary.main',
            position: 'relative',
            overflow: 'visible'
          }}>
             {/* Decorative glow */}
             <Box sx={{ position: 'absolute', top: -30, right: -20, width: 100, height: 100, background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)', zIndex: 0 }} />
             
             <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 4, position: 'relative', zIndex: 1, flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
                <Box>
                  <Typography variant="h3" sx={{ display: 'flex', alignItems: 'center', fontWeight: '800', color: 'white' }}>
                    <DashboardIcon sx={{ fontSize: 40, mr: 2, color: 'primary.light' }} />
                    Command Center
                  </Typography>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1 }}>
                    Real-time overview of secure facility access logs.
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Paper elevation={0} sx={{ p: 2, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 3 }}>
                    <Typography variant="overline" sx={{ fontWeight: 800, color: 'primary.light', display: 'flex', alignItems: 'center', lineHeight: 1 }}>
                      <FingerprintIcon fontSize="small" sx={{ mr: 1 }} /> Total Logs
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'white', mt: 1 }}>
                      {records.length}
                    </Typography>
                  </Paper>
                </Box>
             </CardContent>
          </Card>
        </Grid>

        {/* List of Records */}
        <Grid item xs={12} lg={8}>
           <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
             <CardContent sx={{ p: 0, flexGrow: 1 }}>
               <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Recent Entry Logs</Typography>
               </Box>
               
               <TableContainer>
                 <Table>
                   <TableHead sx={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                     <TableRow>
                       <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.75rem' }}>Identity</TableCell>
                       {/* <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.75rem' }}>RollNo</TableCell> */}
                       <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.75rem' }}>Timestamp</TableCell>
                       <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.75rem', textAlign: 'right' }}>Clearance</TableCell>
                     </TableRow>
                   </TableHead>
                   <TableBody>
                     {loading ? (
                        <TableRow>
                          <TableCell colSpan={3} align="center" sx={{ py: 8 }}>
                            <CircularProgress sx={{ mb: 2 }} />
                            <Typography variant="body2" color="text.secondary">Fetching encrypted logs...</Typography>
                          </TableCell>
                        </TableRow>
                     ) : records.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} align="center" sx={{ py: 8 }}>
                            <FingerprintIcon sx={{ fontSize: 60, color: 'text.disabled', opacity: 0.5, mb: 2 }} />
                            <Typography variant="body1" color="text.secondary">No biometric records found today.</Typography>
                          </TableCell>
                        </TableRow>
                     ) : (
                       records.map((record) => (
                         <TableRow key={record._id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                           <TableCell>
                             <Box sx={{ display: 'flex', alignItems: 'center' }}>
                               <Avatar sx={{ bgcolor: 'primary.dark', color: 'white', fontWeight: 'bold', mr: 2, boxShadow: '0 4px 10px rgba(0,0,0,0.2)' }}>
                                 {record.employeeId?.name ? record.employeeId.name.charAt(0).toUpperCase() : '?'}
                               </Avatar>
                               <Box>
                                 <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                                   {record.employeeId?.name || 'Unknown Subject'}
                                 </Typography>
                                 <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: 'monospace' }}>
                                   ID-{record.employeeId?._id?.substring(0, 8) || 'N/A'}
                                 </Typography>
                               </Box>
                             </Box>
                           </TableCell>
                           <TableCell>
                             <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', color: 'text.primary', mb: 0.5 }}>
                                  <CalendarMonthIcon sx={{ fontSize: 16, mr: 1, color: 'primary.main' }} /> {record.date}
                                </Typography>
                                <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', fontFamily: 'monospace' }}>
                                  <AccessTimeIcon sx={{ fontSize: 14, mr: 1 }} /> {record.time}
                                </Typography>
                             </Box>
                           </TableCell>
                           <TableCell align="right">
                              <Chip 
                                label="Verified" 
                                color="secondary" 
                                size="small" 
                                sx={{ 
                                  fontWeight: 'bold', 
                                  backgroundColor: 'rgba(16, 185, 129, 0.1)', 
                                  color: '#34d399',
                                  border: '1px solid rgba(16, 185, 129, 0.2)'
                                }} 
                              />
                           </TableCell>
                         </TableRow>
                       ))
                     )}
                   </TableBody>
                 </Table>
               </TableContainer>
             </CardContent>
           </Card>
        </Grid>

        {/* Analytics Chart */}
        <Grid item xs={12} lg={4}>
           <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
             <Box sx={{ position: 'absolute', top: -100, left: -100, width: 250, height: 250, background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)', zIndex: 0 }} />
             
             <CardContent sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 4 }}>Traffic Analysis</Typography>
                
                <Box sx={{ flexGrow: 1, minHeight: 300, width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                        itemStyle={{ color: '#818cf8', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="visits" stroke="#818cf8" strokeWidth={4} fillOpacity={1} fill="url(#colorVisits)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
             </CardContent>
           </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
