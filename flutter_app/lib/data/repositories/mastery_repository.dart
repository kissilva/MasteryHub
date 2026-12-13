import '../../domain/models/user_progress_models.dart';
import '../services/local_storage_service.dart';
import '../services/mastery_api_service.dart';
import '../services/seed_asset_service.dart';

class MasteryRepository {
  MasteryRepository({
    SeedAssetService? seedService,
    LocalStorageService? localStorage,
    MasteryApiService? apiService,
  })  : _seedService = seedService ?? const SeedAssetService(),
        _localStorage = localStorage ?? LocalStorageService(),
        _apiService = apiService ?? MasteryApiService();

  final SeedAssetService _seedService;
  final LocalStorageService _localStorage;
  final MasteryApiService _apiService;

  bool get isRemoteSyncEnabled => _apiService.isEnabled;

  Future<(HubSeedContent, UserProgressState)> loadInitialData() async {
    final seed = await _seedService.loadSeedContent();
    final progress = await _localStorage.loadProgress(seed);
    return (seed, progress);
  }

  Future<void> persistProgress(
    UserProgressState state, {
    Map<String, dynamic>? remoteHubAction,
  }) async {
    await _localStorage.saveProgress(state);
    if (_apiService.isEnabled && remoteHubAction != null) {
      try {
        await _apiService.postHubAction(remoteHubAction);
      } catch (_) {
        // Offline-first: local cache remains authoritative until backend is reachable.
      }
    }
  }
}
