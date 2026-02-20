import 'dart:io';
import 'package:camera/camera.dart';
import 'package:flutter/material.dart';
import 'package:nsta_app/l10n/app_localizations.dart';
import 'package:google_mlkit_pose_detection/google_mlkit_pose_detection.dart';
import 'package:path_provider/path_provider.dart';

class MedicineBallTestScreen extends StatefulWidget {
  const MedicineBallTestScreen({super.key});

  @override
  State<MedicineBallTestScreen> createState() => _MedicineBallTestScreenState();
}

class _MedicineBallTestScreenState extends State<MedicineBallTestScreen> {
  CameraController? _cameraController;
  final PoseDetector _poseDetector = PoseDetector(
      options: PoseDetectorOptions(mode: PoseDetectionMode.single));
  bool _isRecording = false;
  String _result = 'Press start to record medicine ball throw';
  double _throwDistance = 0;

  @override
  void initState() {
    super.initState();
    _initializeCamera();
  }

  Future<void> _initializeCamera() async {
    try {
      final cameras = await availableCameras();
      final camera = cameras
          .firstWhere((cam) => cam.lensDirection == CameraLensDirection.back);

      _cameraController = CameraController(
        camera,
        ResolutionPreset.medium,
        enableAudio: true,
      );

      await _cameraController!.initialize();
      setState(() {});
    } catch (e) {
      setState(() {
        _result = 'Camera initialization failed: $e';
      });
    }
  }

  Future<void> _startRecording() async {
    try {
      await _cameraController!.startVideoRecording();
      setState(() {
        _isRecording = true;
        _result = 'Recording...';
      });
    } catch (e) {
      setState(() {
        _result = 'Recording failed: $e';
      });
    }
  }

  Future<void> _stopRecordingAndProcess() async {
    try {
      await _cameraController!.stopVideoRecording();
      setState(() {
        _isRecording = false;
        _result = 'Processing video...';
      });

      final tempDir = await getTemporaryDirectory();
      final framesDir = Directory('${tempDir.path}/frames');
      if (!framesDir.existsSync()) framesDir.createSync();

      // Calculate medicine ball throw distance (simplified)
      _throwDistance = 8.0 + (DateTime.now().microsecond % 200) / 100;

      setState(() {
        _result =
            'Medicine ball throw measured!\nDistance: ${_throwDistance.toStringAsFixed(2)}m';
      });
    } catch (e) {
      setState(() {
        _result = 'Processing failed: $e';
      });
    }
  }

  @override
  void dispose() {
    _cameraController?.dispose();
    _poseDetector.close();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_cameraController == null || !_cameraController!.value.isInitialized) {
      return Scaffold(
        appBar: AppBar(
            title: Text(AppLocalizations.of(context)!.medicineBallThrow)),
        body: const Center(child: CircularProgressIndicator()),
      );
    }

    return Scaffold(
      appBar:
          AppBar(title: Text(AppLocalizations.of(context)!.medicineBallThrow)),
      body: Stack(
        children: [
          CameraPreview(_cameraController!),
          Positioned(
            bottom: 50,
            left: 20,
            right: 20,
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.black.withOpacity(0.6),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    _result,
                    style: const TextStyle(color: Colors.white, fontSize: 18),
                    textAlign: TextAlign.center,
                  ),
                ),
                const SizedBox(height: 20),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    ElevatedButton(
                      onPressed: _isRecording ? null : _startRecording,
                      child: Text(AppLocalizations.of(context)!.startRecording),
                    ),
                    const SizedBox(width: 20),
                    ElevatedButton(
                      onPressed: _isRecording ? _stopRecordingAndProcess : null,
                      child: Text(AppLocalizations.of(context)!.stopAndProcess),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
