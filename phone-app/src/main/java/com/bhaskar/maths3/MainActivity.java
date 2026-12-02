package com.bhaskar.maths3;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Full-screen WebView for the Maths-III revision site running on the Mac (same Wi-Fi). */
public class MainActivity extends Activity {
  private WebView web;
  private FrameLayout root;
  private View setup, videoView;
  private WebChromeClient.CustomViewCallback videoCb;
  private SharedPreferences prefs;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    prefs = getSharedPreferences("site", MODE_PRIVATE);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS);
    root = new FrameLayout(this);
    root.setBackgroundColor(Color.parseColor("#0f161a"));
    setContentView(root);
    CookieManager.getInstance().setAcceptCookie(true);

    web = new WebView(this);
    web.setBackgroundColor(Color.parseColor("#0f161a"));
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setCacheMode(WebSettings.LOAD_DEFAULT);
    s.setSupportZoom(false);
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
        Uri u = r.getUrl(), home = Uri.parse(siteUrl());
        if (u.getHost() != null && u.getHost().equals(home.getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) {}
        return true;   // other sites (YouTube, GitHub…) open in their own app or the browser
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (r.isForMainFrame()) showSetup("Couldn't reach the site (" + e.getDescription() + "). Is the Mac on, the site running, and the phone on the same Wi‑Fi?");
      }
      @Override public void onReceivedHttpError(WebView v, WebResourceRequest r, WebResourceResponse res) {
        if (r.isForMainFrame() && res.getStatusCode() == 403) showSetup("The site refused the key. On the Mac, click the phone icon and copy the link into the box below.");
      }
    });
    web.setWebChromeClient(new WebChromeClient() {   // full-screen YouTube videos
      @Override public void onShowCustomView(View view, CustomViewCallback cb) {
        videoView = view; videoCb = cb;
        root.addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
      }
      @Override public void onHideCustomView() {
        if (videoView != null) { root.removeView(videoView); videoView = null; if (videoCb != null) videoCb.onCustomViewHidden(); }
        hideBars();
      }
    });
    root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    if (b != null) web.restoreState(b); else web.loadUrl(siteUrl());
  }

  private String siteUrl() { return prefs.getString("url", BuildInfo.DEFAULT_URL); }

  /** A plain screen to fix the address when the site can't be reached. */
  private void showSetup(String why) {
    if (setup != null) root.removeView(setup);
    LinearLayout box = new LinearLayout(this);
    box.setOrientation(LinearLayout.VERTICAL);
    box.setGravity(Gravity.CENTER_VERTICAL);
    int p = dp(24);
    box.setPadding(p, p, p, p);
    box.setBackgroundColor(Color.parseColor("#0f161a"));
    box.setClickable(true);
    TextView title = new TextView(this); title.setText("Maths·III"); title.setTextSize(26); title.setTextColor(Color.parseColor("#e2eaeb"));
    TextView msg = new TextView(this); msg.setText(why + "\n\nIf the Mac's address changed, open the site on the Mac, click the phone icon, press Copy link, send it to your phone and paste it here."); msg.setTextSize(15); msg.setTextColor(Color.parseColor("#93a6ab")); msg.setPadding(0, dp(10), 0, dp(14));
    EditText url = new EditText(this); url.setText(siteUrl()); url.setTextColor(Color.parseColor("#e2eaeb")); url.setSingleLine(true); url.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
    LinearLayout row = new LinearLayout(this); row.setPadding(0, dp(12), 0, 0);
    Button retry = new Button(this); retry.setText("Retry");
    Button save = new Button(this); save.setText("Use this address");
    row.addView(retry); row.addView(save);
    box.addView(title); box.addView(msg); box.addView(url); box.addView(row);
    retry.setOnClickListener(v -> { hideSetup(); web.loadUrl(siteUrl()); });
    save.setOnClickListener(v -> {
      String u = url.getText().toString().trim();
      if (!u.startsWith("http")) u = "http://" + u;
      prefs.edit().putString("url", u).apply();
      hideSetup(); web.loadUrl(u);
    });
    setup = box;
    root.addView(box, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
  }
  private void hideSetup() { if (setup != null) { root.removeView(setup); setup = null; } hideBars(); }

  private int dp(int v) { return Math.round(v * getResources().getDisplayMetrics().density); }

  private void hideBars() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getInsetsController();
      if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
    } else {
      getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
          | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }
  }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }

  @Override public void onBackPressed() {
    if (videoView != null) { web.getWebChromeClient().onHideCustomView(); return; }
    if (setup != null) { super.onBackPressed(); return; }
    if (web.canGoBack()) web.goBack(); else super.onBackPressed();
  }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  @Override protected void onPause() { super.onPause(); web.onPause(); CookieManager.getInstance().flush(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
}
