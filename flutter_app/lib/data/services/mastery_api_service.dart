import 'dart:convert';
import 'package:http/http.dart' as http;

/// Optional REST API client pointing to the Next.js Mastery Hub backend.
///
/// Configure at build/run time via:
/// `--dart-define=API_BASE_URL=https://your-backend.vercel.app`
///
/// Keeps server-only secrets (like `GEMINI_API_KEY`) strictly on the server.
class MasteryApiService {
  MasteryApiService({
    String? baseUrl,
    http.Client? client,
  })  : _baseUrl = (baseUrl ??
                const String.fromEnvironment('API_BASE_URL', defaultValue: ''))
            .trim(),
        _client = client ?? http.Client();

  final String _baseUrl;
  final http.Client _client;

  bool get isEnabled => _baseUrl.isNotEmpty;

  Future<Map<String, dynamic>?> postHubAction(
    Map<String, dynamic> payload,
  ) async {
    if (!isEnabled) return null;
    final response = await _client.post(
      Uri.parse('$_baseUrl/api/hub'),
      headers: const {
        'Content-Type': 'application/json; charset=UTF-8',
        'Accept': 'application/json',
      },
      body: jsonEncode(payload),
    );
    if (response.statusCode == 200 || response.statusCode == 201) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Sync error (${response.statusCode})');
  }

  Future<Map<String, dynamic>?> fetchProgressSnapshot() async {
    if (!isEnabled) return null;
    final response = await _client.get(
      Uri.parse('$_baseUrl/api/progress'),
      headers: const {'Accept': 'application/json'},
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Fetch progress failed (${response.statusCode})');
  }

  Future<Map<String, dynamic>> evaluateModuleWithServer({
    required String trackId,
    required String moduleId,
    required String userAnswer,
    String learningMode = 'standard',
  }) async {
    if (!isEnabled) {
      throw StateError(
        'Configura API_BASE_URL para usar evaluación IA con Gemini en servidor.',
      );
    }
    final response = await _client.post(
      Uri.parse('$_baseUrl/api/evaluate'),
      headers: const {
        'Content-Type': 'application/json; charset=UTF-8',
        'Accept': 'application/json',
      },
      body: jsonEncode({
        'mode': 'module',
        'trackId': trackId,
        'moduleId': moduleId,
        'userAnswer': userAnswer,
        'learningMode': learningMode,
      }),
    );
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    }
    throw Exception('Evaluación fallida (${response.statusCode})');
  }
}
