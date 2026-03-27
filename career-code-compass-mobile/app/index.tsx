import { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
  Platform,
  TextInput,
  SafeAreaView,
} from "react-native";
import { WebView } from "react-native-webview";

// Change this to your web app URL:
// - If running locally: use your computer's IP + port (e.g., "http://10.158.91.118:8080")
// - If deployed: use the deployed URL (e.g., "https://your-app.vercel.app")
const DEFAULT_URL = "http://10.158.91.118:8080";

export default function Index() {
  const webViewRef = useRef<WebView>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [url, setUrl] = useState(DEFAULT_URL);
  const [inputUrl, setInputUrl] = useState(DEFAULT_URL);

  const handleRetry = () => {
    setHasError(false);
    setIsLoading(true);
    webViewRef.current?.reload();
  };

  const handleUrlSubmit = () => {
    const newUrl = inputUrl.trim();
    if (newUrl) {
      setUrl(newUrl.startsWith("http") ? newUrl : `http://${newUrl}`);
      setShowUrlInput(false);
      setHasError(false);
      setIsLoading(true);
    }
  };

  if (hasError) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Connection Failed</Text>
          <Text style={styles.errorMessage}>
            {errorMessage || "Could not connect to the website."}
          </Text>
          <Text style={styles.errorHint}>
            Make sure your web app is running at:
          </Text>
          <Text style={styles.errorUrl}>{url}</Text>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
              <Text style={styles.retryButtonText}>🔄 Retry</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.changeUrlButton}
              onPress={() => {
                setInputUrl(url);
                setShowUrlInput(true);
              }}
            >
              <Text style={styles.changeUrlButtonText}>✏️ Change URL</Text>
            </TouchableOpacity>
          </View>

          {showUrlInput && (
            <View style={styles.urlInputContainer}>
              <TextInput
                style={styles.urlInput}
                value={inputUrl}
                onChangeText={setInputUrl}
                placeholder="http://your-ip:8080"
                placeholderTextColor="#64748b"
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="url"
                onSubmitEditing={handleUrlSubmit}
              />
              <TouchableOpacity
                style={styles.goButton}
                onPress={handleUrlSubmit}
              >
                <Text style={styles.goButtonText}>Go</Text>
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.helpBox}>
            <Text style={styles.helpTitle}>💡 Quick Fix</Text>
            <Text style={styles.helpText}>
              1. Run your web app: cd career-code-compass && npm run dev{"\n"}
              2. Make sure your phone and computer are on the same WiFi{"\n"}
              3. Use your computer's IP address (not localhost)
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

      {/* Loading overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#6366f1" />
          <Text style={styles.loadingText}>Loading Career Code Compass...</Text>
          <Text style={styles.loadingSubText}>Connecting to {url}</Text>
        </View>
      )}

      {/* WebView */}
      <WebView
        ref={webViewRef}
        source={{ uri: url }}
        style={[styles.webview, isLoading && { opacity: 0 }]}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        onError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          setHasError(true);
          setErrorMessage(nativeEvent.description || "Failed to load the page");
        }}
        onHttpError={(syntheticEvent) => {
          const { nativeEvent } = syntheticEvent;
          if (nativeEvent.statusCode >= 400) {
            setHasError(true);
            setErrorMessage(
              `HTTP Error ${nativeEvent.statusCode}: ${nativeEvent.description}`
            );
          }
        }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={false}
        scalesPageToFit={true}
        allowsBackForwardNavigationGestures={true}
        pullToRefreshEnabled={true}
        originWhitelist={["*"]}
        mixedContentMode="always"
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  webview: {
    flex: 1,
  },
  // Loading styles
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  loadingText: {
    color: "#e2e8f0",
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
  },
  loadingSubText: {
    color: "#64748b",
    fontSize: 13,
    marginTop: 6,
  },
  // Error styles
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#0f172a",
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorTitle: {
    color: "#f87171",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
  },
  errorMessage: {
    color: "#94a3b8",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 20,
  },
  errorHint: {
    color: "#64748b",
    fontSize: 13,
    marginBottom: 4,
  },
  errorUrl: {
    color: "#6366f1",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 24,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: "#6366f1",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  changeUrlButton: {
    backgroundColor: "#1e293b",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },
  changeUrlButtonText: {
    color: "#e2e8f0",
    fontSize: 16,
    fontWeight: "600",
  },
  urlInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 20,
    width: "100%",
    maxWidth: 400,
  },
  urlInput: {
    flex: 1,
    backgroundColor: "#1e293b",
    color: "#e2e8f0",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#334155",
    fontSize: 14,
  },
  goButton: {
    backgroundColor: "#6366f1",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  goButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  helpBox: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 12,
    width: "100%",
    maxWidth: 400,
    borderWidth: 1,
    borderColor: "#334155",
  },
  helpTitle: {
    color: "#e2e8f0",
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
  },
  helpText: {
    color: "#94a3b8",
    fontSize: 13,
    lineHeight: 22,
  },
});
