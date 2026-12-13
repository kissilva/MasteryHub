import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../../domain/models/user_progress_models.dart';

class LocalStorageService {
  static const String _storageKey = 'mastery_hub_progress_v3';

  Future<UserProgressState> loadProgress(HubSeedContent seed) async {
    final prefs = await SharedPreferences.getInstance();
    final raw = prefs.getString(_storageKey);
    if (raw == null || raw.isEmpty) {
      return UserProgressState.initial(seed);
    }
    try {
      final map = jsonDecode(raw) as Map<String, dynamic>;
      return UserProgressState.fromJson(map, seed);
    } on FormatException {
      return UserProgressState.initial(seed);
    }
  }

  Future<void> saveProgress(UserProgressState state) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_storageKey, jsonEncode(state.toJson()));
  }
}
