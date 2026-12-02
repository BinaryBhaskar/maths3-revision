package com.bhaskar.maths3;

import android.app.Activity;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Insets;
import android.widget.ImageButton;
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
import android.webkit.JavascriptInterface;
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
  private LinearLayout rail, row;
  private int cutLeft, cutTop;
  private boolean agy;                                 // the agy chat is open: it has its own scale and rotation
  private ImageButton agyBtn;
  private TextView zoomLabel;
  private static final int[] ZOOMS = { 60, 70, 75, 80, 90, 100, 110, 125, 140, 160 };

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    prefs = getSharedPreferences("site", MODE_PRIVATE);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS);
    root = new FrameLayout(this);
    root.setBackgroundColor(bg());
    row = new LinearLayout(this);                       // [ toolbar | site ], toolbar on the camera side
    root.addView(row, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
    setContentView(root);
    applyOrientation();
    root.setOnApplyWindowInsetsListener((v, in) -> {
      if (Build.VERSION.SDK_INT >= 30) {
        Insets i = in.getInsetsIgnoringVisibility(WindowInsets.Type.displayCutout() | WindowInsets.Type.statusBars());
        cutLeft = i.left; cutTop = i.top;
        int kb = in.getInsets(WindowInsets.Type.ime()).bottom;   // keep the page above the keyboard
        if (row.getPaddingBottom() != kb) row.setPadding(0, 0, 0, kb);
      } else if (in.getDisplayCutout() != null) { cutLeft = in.getDisplayCutout().getSafeInsetLeft(); cutTop = in.getDisplayCutout().getSafeInsetTop(); }
      sizeRail();
      return in;
    });
    CookieManager.getInstance().setAcceptCookie(true);

    web = new WebView(this);
    web.setBackgroundColor(bg());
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
      @Override public void onPageStarted(WebView v, String url, android.graphics.Bitmap f) { setAgy(false); }
      @Override public void onPageCommitVisible(WebView v, String url) { applyZoom(); }
      @Override public void onPageFinished(WebView v, String url) { applyZoom(); }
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
    // the page tells us when the agy chat opens or closes (app.js: window.M3App.agy(open))
    web.addJavascriptInterface(new Object() {
      @JavascriptInterface public void agy(boolean open) { runOnUiThread(() -> setAgy(open)); }
    }, "M3App");
    relayout();
    if (b != null) web.restoreState(b); else web.loadUrl(siteUrl());
  }

  private boolean night() { return (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES; }
  private int bg() { return Color.parseColor(night() ? "#0f161a" : "#f5f8f7"); }
  private int fg() { return Color.parseColor(night() ? "#93a6ab" : "#56676d"); }

  private boolean portrait() { return getResources().getConfiguration().orientation == Configuration.ORIENTATION_PORTRAIT; }
  /** Landscape: toolbar down the left edge. Portrait: across the top. Either way it covers the camera, not the site. */
  private void relayout() {
    boolean p = portrait();
    row.removeAllViews();
    row.setOrientation(p ? LinearLayout.VERTICAL : LinearLayout.HORIZONTAL);
    rail = buildRail(p);
    row.addView(rail, p ? new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(48)) : new LinearLayout.LayoutParams(dp(52), ViewGroup.LayoutParams.MATCH_PARENT));
    row.addView(web, p ? new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f) : new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 1f));
    sizeRail();
    applyZoom();
  }
  private void sizeRail() {
    if (rail == null) return;
    boolean p = portrait();
    ViewGroup.LayoutParams lp = rail.getLayoutParams();
    if (p) { int h = Math.max(dp(48), cutTop + dp(4)); if (lp.height != h) { lp.height = h; rail.setLayoutParams(lp); } }
    else { int w = Math.max(dp(52), cutLeft + dp(8)); if (lp.width != w) { lp.width = w; rail.setLayoutParams(lp); } }
  }
  @Override public void onConfigurationChanged(Configuration c) { super.onConfigurationChanged(c); relayout(); hideBars(); }
  private String key(String k) { return agy ? k + ".agy" : k; }   // separate settings for the agy chat and the rest of the site
  private void toggleRotation() {
    int o = portrait() ? ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT;
    prefs.edit().putInt(key("orient"), o).apply();
    setRequestedOrientation(o);
  }
  private void applyOrientation() {
    int o = prefs.getInt(key("orient"), agy ? prefs.getInt("orient", -1) : -1);   // agy starts like the site until you rotate it
    setRequestedOrientation(o == -1 ? ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED : o);
  }
  private void setAgy(boolean on) {
    if (agy == on) return;
    agy = on;
    if (agyBtn != null) { agyBtn.setColorFilter(on ? Color.WHITE : fg()); agyBtn.setBackgroundColor(on ? Color.parseColor("#0d6a74") : Color.TRANSPARENT); }
    applyOrientation();
    applyZoom();
  }

  /** Toolbar: back + reload at the top, page scale + address at the bottom (the middle stays clear for the camera). */
  private LinearLayout buildRail(boolean horizontal) {
    LinearLayout r = new LinearLayout(this);
    r.setOrientation(horizontal ? LinearLayout.HORIZONTAL : LinearLayout.VERTICAL);
    r.setGravity(horizontal ? Gravity.CENTER_VERTICAL | Gravity.BOTTOM : Gravity.CENTER_HORIZONTAL);
    r.setBackgroundColor(bg());
    if (horizontal) r.setPadding(dp(10), 0, dp(10), 0); else r.setPadding(0, dp(10), 0, dp(10));
    r.addView(railBtn(R.drawable.ic_back, "Back", v -> onBackPressed()));
    r.addView(railBtn(R.drawable.ic_reload, "Reload", v -> web.reload()));
    agyBtn = railBtn(R.drawable.ic_agy, "Ask agy", v -> web.evaluateJavascript("window.m3Agy && m3Agy(" + !agy + ")", null));
    if (agy) { agyBtn.setColorFilter(Color.WHITE); agyBtn.setBackgroundColor(Color.parseColor("#0d6a74")); }
    r.addView(agyBtn);
    r.addView(railBtn(R.drawable.ic_rotate, horizontal ? "Turn to landscape" : "Turn to portrait", v -> toggleRotation()));
    View gap = new View(this);                         // the camera sits here
    r.addView(gap, horizontal ? new LinearLayout.LayoutParams(0, 1, 1f) : new LinearLayout.LayoutParams(1, 0, 1f));
    r.addView(railBtn(horizontal ? R.drawable.ic_minus : R.drawable.ic_plus, horizontal ? "Smaller" : "Bigger", v -> stepZoom(horizontal ? -1 : +1)));
    zoomLabel = new TextView(this);
    zoomLabel.setTextColor(fg()); zoomLabel.setTextSize(11); zoomLabel.setGravity(Gravity.CENTER);
    zoomLabel.setPadding(dp(6), dp(6), dp(6), dp(6));
    zoomLabel.setContentDescription("Page scale. Tap to reset to 100%");
    zoomLabel.setOnClickListener(v -> { prefs.edit().putInt(key("zoom"), 100).apply(); applyZoom(); });
    r.addView(zoomLabel);
    r.addView(railBtn(horizontal ? R.drawable.ic_plus : R.drawable.ic_minus, horizontal ? "Bigger" : "Smaller", v -> stepZoom(horizontal ? +1 : -1)));
    View sp = new View(this);
    r.addView(sp, new LinearLayout.LayoutParams(dp(14), dp(14)));
    r.addView(railBtn(R.drawable.ic_link, "Site address", v -> showSetup("The app opens this address.")));
    return r;
  }
  private ImageButton railBtn(int icon, String label, View.OnClickListener on) {
    ImageButton b = new ImageButton(this);
    b.setImageResource(icon);
    b.setColorFilter(fg());
    b.setBackground(getDrawable(android.R.drawable.list_selector_background));
    b.setContentDescription(label);
    b.setTooltipText(label);
    b.setOnClickListener(on);
    b.setLayoutParams(new LinearLayout.LayoutParams(dp(44), dp(44)));
    return b;
  }
  private int zoom() { return prefs.getInt(key("zoom"), agy ? prefs.getInt("zoom", 100) : 100); }
  private void stepZoom(int dir) {
    int z = zoom(), i = 0;
    while (i < ZOOMS.length - 1 && ZOOMS[i] < z) i++;
    if (ZOOMS[i] != z && dir < 0) i++;            // between steps: go to the nearer one in that direction
    i = Math.max(0, Math.min(ZOOMS.length - 1, i + dir));
    prefs.edit().putInt(key("zoom"), ZOOMS[i]).apply();
    applyZoom();
  }
  /** Page scale: CSS zoom on the whole page, so the layout reflows (unlike pinch zoom). */
  private void applyZoom() {
    int z = zoom();
    if (zoomLabel != null) zoomLabel.setText(z + "%");
    web.evaluateJavascript("document.documentElement.style.zoom = '" + (z / 100.0) + "'", null);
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
    box.setBackgroundColor(bg());
    box.setClickable(true);
    TextView title = new TextView(this); title.setText("Maths·III"); title.setTextSize(26); title.setTextColor(night() ? Color.parseColor("#e2eaeb") : Color.parseColor("#16232a"));
    TextView msg = new TextView(this); msg.setText(why + "\n\nIf the Mac's address changed, open the site on the Mac, click the phone icon, press Copy link, send it to your phone and paste it here."); msg.setTextSize(15); msg.setTextColor(fg()); msg.setPadding(0, dp(10), 0, dp(14));
    EditText url = new EditText(this); url.setText(siteUrl()); url.setTextColor(night() ? Color.parseColor("#e2eaeb") : Color.parseColor("#16232a")); url.setSingleLine(true); url.setInputType(InputType.TYPE_TEXT_VARIATION_URI);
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
    if (setup != null) { hideSetup(); return; }
    if (agy) { web.evaluateJavascript("window.m3Agy && m3Agy(false)", null); return; }
    if (web.canGoBack()) web.goBack(); else super.onBackPressed();
  }
  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  @Override protected void onPause() { super.onPause(); web.onPause(); CookieManager.getInstance().flush(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
}
