import React, { useRef, useState, useEffect } from 'react';
import * as faceapi from 'face-api.js';
import { registerEmployee } from '../api';
import toast from 'react-hot-toast';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function Register() {
  const videoRef = useRef();
  const [roll_no, setRoll_no] = useState('');
  const [name, setName] = useState('');
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = '/models';
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
      } catch (err) {
        console.error('Failed to load models', err);
        setErrorMsg('Failed to initialize AI core.');
      }
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: { width: 640, height: 480 } })
      .then((currentStream) => {
        if (videoRef.current) videoRef.current.srcObject = currentStream;
      })
      .catch((err) => {
        console.error(err);
        setErrorMsg('Camera access denied. Please allow camera permissions.');
      });
  };

  const stopVideo = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
    }
  };

  useEffect(() => {
    if (modelsLoaded) {
      startVideo();
    }
    return () => stopVideo();
  }, [modelsLoaded]);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!roll_no.trim()) {
      toast.error('Please enter a valid Student Roll No.');
      return;
    }
    if (!name.trim()) {
      toast.error('Please enter a valid Student Name.');
      return;
    }

    setLoading(true);

    try {
      if (!videoRef.current || videoRef.current.paused) {
        throw new Error("Video feed is not active");
      }

      const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 });
      const detection = await faceapi
        .detectSingleFace(videoRef.current, options)
        .withFaceLandmarks()
        .withFaceDescriptor();

      if (!detection) {
        toast.error('No face detected! Look directly at the camera in good lighting.');
        setLoading(false);
        return;
      }

      const faceDescriptor = Array.from(detection.descriptor);

      await registerEmployee({ roll_no, name, faceDescriptor });

      toast.success(`Identity enrolled: ${name}`);
      setRoll_no('');
      setName('');
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || 'Registration sequence failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 650, mx: 'auto', width: '80%' }}>
      <Card>
        {/* Header decoration */}
        <Box sx={{ height: 4, background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)' }} />

        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Box sx={{
              bgcolor: 'primary.main',
              color: 'white',
              p: 1.5,
              borderRadius: 2,
              mr: 2,
              display: 'flex',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)'
            }}>
              <PersonAddAltIcon />
            </Box>
            <Box>
              <Typography variant="h4" component="h1" sx={{ color: 'text.primary', mb: 0.5 }}>
                Identity Registration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enroll a new biometric identity into the secure system.
              </Typography>
            </Box>
          </Box>

          <Box sx={{
            position: 'relative',
            borderRadius: 3,
            overflow: 'hidden',
            bgcolor: 'background.default',
            aspectRatio: '4/3',
            mb: 4,
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {!modelsLoaded && !errorMsg && (
              <Box sx={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
                <CircularProgress size={48} thickness={4} sx={{ mb: 2 }} />
                <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2 }}>
                  Booting AI Core...
                </Typography>
              </Box>
            )}

            {errorMsg && (
              <Box sx={{ position: 'absolute', zIndex: 10, px: 3, width: '100%' }}>
                <Alert severity="error" variant="filled">{errorMsg}</Alert>
              </Box>
            )}

            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scaleX(-1)', // mirror
                opacity: modelsLoaded ? 1 : 0,
                transition: 'opacity 0.8s ease-in'
              }}
            />

            {/* Viewfinder brackets overlay */}
            <Box sx={{ position: 'absolute', top: 16, left: 16, width: 40, height: 40, borderTop: 2, borderLeft: 2, borderColor: 'primary.main', borderTopLeftRadius: 12, opacity: 0.5, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', top: 16, right: 16, width: 40, height: 40, borderTop: 2, borderRight: 2, borderColor: 'primary.main', borderTopRightRadius: 12, opacity: 0.5, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', bottom: 16, left: 16, width: 40, height: 40, borderBottom: 2, borderLeft: 2, borderColor: 'primary.main', borderBottomLeftRadius: 12, opacity: 0.5, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', bottom: 16, right: 16, width: 40, height: 40, borderBottom: 2, borderRight: 2, borderColor: 'primary.main', borderBottomRightRadius: 12, opacity: 0.5, pointerEvents: 'none' }} />
          </Box>

          <form onSubmit={handleRegister}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                fullWidth
                label="Student RollNo"
                variant="outlined"
                value={roll_no}
                onChange={(e) => setRoll_no(e.target.value)}
                placeholder="2308021539001"
                disabled={loading || !modelsLoaded}
                InputProps={{
                  sx: { borderRadius: 2 }
                }}
              />
              <TextField
                fullWidth
                label="Student Name"
                variant="outlined"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g. Jane Doe"
                disabled={loading || !modelsLoaded}
                InputProps={{
                  sx: { borderRadius: 2 }
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading || !modelsLoaded || !!errorMsg}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <AutoAwesomeIcon />}
                sx={{
                  py: 1.8,
                  fontSize: '1.1rem',
                  background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
                  }
                }}
              >
                {loading ? 'Extracting Biometrics...' : 'Register Identity'}
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
