import 'dart:convert';
import 'package:flutter/services.dart';
import '../../domain/models/user_progress_models.dart';

class SeedAssetService {
  const SeedAssetService({this.bundle});

  final AssetBundle? bundle;

  Future<HubSeedContent> loadSeedContent() async {
    final activeBundle = bundle ?? rootBundle;
    final raw = await activeBundle.loadString('assets/data/seed_content.json');
    final decoded = jsonDecode(raw) as Map<String, dynamic>;
    return HubSeedContent.fromJson(decoded);
  }
}
