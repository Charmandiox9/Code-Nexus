import 'package:graphql_flutter/graphql_flutter.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:app/main.dart';
import 'package:app/core/providers/auth_provider.dart';
import 'package:app/core/network/graphql_provider.dart';

void main() {
  testWidgets('shows the CodeNexus splash screen', (WidgetTester tester) async {
    SharedPreferences.setMockInitialValues({});
    final preferences = await SharedPreferences.getInstance();
    final graphqlClient = GraphQLClient(
      cache: GraphQLCache(),
      link: HttpLink('http://localhost:3000/graphql'),
    );

    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          sharedPreferencesProvider.overrideWithValue(preferences),
          graphqlClientProvider.overrideWithValue(graphqlClient),
        ],
        child: const CodeNexusApp(),
      ),
    );

    expect(find.text('CodeNexus'), findsOneWidget);

    // Finish the splash timer so the widget test leaves no pending timers.
    await tester.pump(const Duration(seconds: 2));
    await tester.pump();
  });
}
