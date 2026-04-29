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
  Avatar,
  Chip,
  CircularProgress,
  useTheme,
  Button
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FingerprintIcon from '@mui/icons-material/Fingerprint';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import DownloadIcon from '@mui/icons-material/Download';
import SecurityIcon from '@mui/icons-material/Security';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import RefreshIcon from '@mui/icons-material/Refresh';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const theme = useTheme();

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const res = await getAttendance();
      setRecords(res.data);
    } catch (err) {
      console.error('Error fetching attendance records', err);
      toast.error('Failed to sync logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);
  const handleExportCSV = () => {
    if (records.length === 0) {
      toast.error('No records to export');
      return;
    }

    const headers = ['Identity', 'Roll No', 'Date', 'Time', 'Status'];
    const csvRows = [headers.join(',')];

    records.forEach(record => {
      const name = record.employeeId?.name || 'Unknown';
      const roll = record.employeeId?.roll_no || 'N/A';
      const row = `"${name}","${roll}","${record.date}","${record.time}","Verified"`;
      csvRows.push(row);
    });

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `Attendance_Logs_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast.success('Logs exported successfully');
  };

  const getWeeklyData = (records) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const counts = {
      Sun: 0,
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0,
    };

    records.forEach((record) => {
      if (record.date) {
        const dayIndex = new Date(record.date).getDay();
        const dayName = days[dayIndex];
        counts[dayName]++;
      }
    });

    return days.map((day) => ({
      name: day,
      visits: counts[day],
    }));
  };

  const chartData = getWeeklyData(records);

  const todayDate = new Date().toISOString().split('T')[0];
  const todayLogs = records.filter(r => r.date === todayDate).length;
  const uniqueIdentities = new Set(records.map(r => r.employeeId?._id)).size;

  return (
    <Box sx={{ flexGrow: 1, width: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 800, color: 'white', display: 'flex', alignItems: 'center' }}>
            <DashboardIcon sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
            Tactical Overview
          </Typography>
          <Typography variant="subtitle1" sx={{ color: 'text.secondary', mt: 0.5 }}>
            Real-time biometric telemetry and facility access control.
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<RefreshIcon />}
            onClick={fetchRecords}
            disabled={loading}
            sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 'bold' }}
          >
            Sync
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<DownloadIcon />}
            onClick={handleExportCSV}
            sx={{
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
              boxShadow: '0 4px 14px rgba(99,102,241,0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
              }
            }}
          >
            Export Logs
          </Button>
        </Box>
      </Box>

      {/* KPI Cards */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4
        }}
      >
        <Card sx={{ width: '33%', background: 'rgba(30, 41, 59, 0.7)', borderLeft: '4px solid #3b82f6', height: '100%' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 'bold' }}>Total Logs</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: 'white' }}>{records.length}</Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(59,130,246,0.1)', color: '#3b82f6', width: 56, height: 56 }}>
                <FingerprintIcon fontSize="large" />
              </Avatar>
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ width: '33%', background: 'rgba(30, 41, 59, 0.7)', borderLeft: '4px solid #10b981', height: '100%' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 'bold' }}>Verified Today</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: 'white' }}>{todayLogs}</Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(16,185,129,0.1)', color: '#10b981', width: 56, height: 56 }}>
                <SecurityIcon fontSize="large" />
              </Avatar>
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ width: '33%', background: 'rgba(30, 41, 59, 0.7)', borderLeft: '4px solid #a855f7', height: '100%' }}>
          <CardContent sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 'bold' }}>Active Identities</Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: 'white' }}>{uniqueIdentities}</Typography>
              </Box>
              <Avatar sx={{ bgcolor: 'rgba(168,85,247,0.1)', color: '#a855f7', width: 56, height: 56 }}>
                <HowToRegIcon fontSize="large" />
              </Avatar>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 4
        }}
      >
        {/* List of Records */}
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderTop: '2px solid rgba(255,255,255,0.1)' }}>
          <Box sx={{ p: 3, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
              <CalendarMonthIcon sx={{ mr: 1, color: 'text.secondary' }} />
              Recent Authentications
            </Typography>
          </Box>

          <CardContent sx={{ p: 0, flexGrow: 1, '&:last-child': { pb: 0 } }}>
            <TableContainer sx={{ maxHeight: 450, overflowX: 'auto' }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ bgcolor: '#1e293b', color: 'text.secondary', fontWeight: 'bold' }}>SUBJECT</TableCell>
                    <TableCell sx={{ bgcolor: '#1e293b', color: 'text.secondary', fontWeight: 'bold' }}>TIMESTAMP</TableCell>
                    <TableCell align="right" sx={{ bgcolor: '#1e293b', color: 'text.secondary', fontWeight: 'bold' }}>STATUS</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={3} align="center" sx={{ py: 8 }}>
                        <CircularProgress sx={{ mb: 2 }} />
                        <Typography variant="body2" color="text.secondary">Decrypting secure logs...</Typography>
                      </TableCell>
                    </TableRow>
                  ) : records.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} align="center" sx={{ py: 8 }}>
                        <FingerprintIcon sx={{ fontSize: 60, color: 'text.disabled', opacity: 0.3, mb: 2 }} />
                        <Typography variant="body1" color="text.secondary">No biometric records found.</Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    records.map((record) => (
                      <TableRow key={record._id} hover sx={{ transition: 'background-color 0.2s', '&:hover': { bgcolor: 'rgba(99,102,241,0.05)' } }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ bgcolor: 'primary.dark', color: 'white', fontWeight: 'bold', mr: 2, boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                              {record.employeeId?.name ? record.employeeId.name.charAt(0).toUpperCase() : '?'}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                                {record.employeeId?.name || 'Unknown Subject'}
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: 'monospace' }}>
                                ID: {record.employeeId?._id || 'N/A'}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                              {record.date}
                            </Typography>
                            <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', color: 'text.secondary', fontFamily: 'monospace' }}>
                              <AccessTimeIcon sx={{ fontSize: 12, mr: 0.5 }} /> {record.time}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Chip
                            label="GRANTED"
                            size="small"
                            sx={{
                              fontWeight: 'bold',
                              letterSpacing: 1,
                              bgcolor: 'rgba(16, 185, 129, 0.1)',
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

        {/* Analytics Chart */}
        <Card sx={{ height: '100%', minHeight: { xs: 400, lg: 'auto' }, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', borderTop: '2px solid rgba(168,85,247,0.5)' }}>
          <Box sx={{ position: 'absolute', top: -100, left: -100, width: 250, height: 250, background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)', zIndex: 0 }} />

          <CardContent sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', p: 3 }}>
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Traffic Analysis</Typography>
              <Typography variant="body2" color="text.secondary">Weekly verification volume</Typography>
            </Box>

            <Box sx={{ flexGrow: 1, minHeight: 300, width: '100%', ml: -2 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.6} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15,23,42,0.95)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      color: '#fff',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
                    }}
                    itemStyle={{ color: '#c084fc', fontWeight: 'bold' }}
                    cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2, strokeDasharray: '5 5' }}
                  />
                  <Area type="monotone" dataKey="visits" name="Authentications" stroke="#c084fc" strokeWidth={4} fillOpacity={1} fill="url(#colorVisits)" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}