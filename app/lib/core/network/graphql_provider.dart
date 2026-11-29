import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:graphql_flutter/graphql_flutter.dart';

import 'package:flutter_dotenv/flutter_dotenv.dart';
import '../providers/auth_provider.dart';

// Configuración de la URL
String get _graphqlEndpoint {
  return dotenv.env['API_URL'] ??
      (kIsWeb
          ? 'http://localhost:3000/graphql'
          : 'http://10.0.2.2:3000/graphql');
}

final graphqlClientProvider = Provider<GraphQLClient>((ref) {
  final HttpLink httpLink = HttpLink(_graphqlEndpoint);
  final prefs = ref.watch(sharedPreferencesProvider);
  final authLink = AuthLink(
    getToken: () async {
      final token = prefs.getString('token');
      return token == null || token.isEmpty ? null : 'Bearer $token';
    },
  );

  return GraphQLClient(
    cache: GraphQLCache(store: HiveStore()),
    link: authLink.concat(httpLink),
  );
});
