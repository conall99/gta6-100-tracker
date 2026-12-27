# Deploying LEONIDA 100% to Google Cloud Run + Firestore

This app is zero-dependency Node.js (`>= 20`) and automatically switches from local JSON storage to **Google Cloud Firestore** when running on **Google Cloud Run**.

## 1. Prerequisites
- A Google Cloud Project with billing enabled
- `gcloud` CLI authenticated (`gcloud auth login`)

## 2. Enable APIs & Create Firestore Database (Native Mode)
```bash
export PROJECT_ID="your-gcp-project-id"
export REGION="us-central1"

gcloud config set project "$PROJECT_ID"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com firestore.googleapis.com

# Create the default Firestore database (skip if you already have one)
gcloud firestore databases create --location="$REGION" --type=firestore-native
```

## 3. Generate a Strong Session Secret
```bash
export SESSION_SECRET=$(openssl rand -hex 32)
```
*(For production hardening, you can store `SESSION_SECRET` in Google Secret Manager and mount it via `--set-secrets`.)*

## 4. Deploy to Cloud Run
```bash
cd /data/data/com.termux/files/home/gta6-100-tracker

gcloud run deploy leonida-100-tracker \
  --source . \
  --region "$REGION" \
  --allow-unauthenticated \
  --set-env-vars "STORAGE_BACKEND=firestore,GOOGLE_CLOUD_PROJECT=${PROJECT_ID},SESSION_SECRET=${SESSION_SECRET}"
```

### Grant Cloud Run Service Account Firestore Access (if needed)
Ensure the Cloud Run runtime service account (by default `<PROJECT_NUMBER>-compute@developer.gserviceaccount.com`) has the **`roles/datastore.user`** IAM role:
```bash
PROJECT_NUMBER=$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')
gcloud projects add-iam-policy-binding "$PROJECT_ID" \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/datastore.user"
```

## 5. (Optional) Enable "Continue with Google" Sign-In
Email & Password accounts work immediately out of the box. To also display a **Continue with Google** button:
1. Go to **Google Cloud Console → APIs & Services → Credentials → Create Credentials → OAuth client ID → Web application**.
2. Add your Cloud Run URL (e.g., `https://leonida-100-tracker-xxxxx.a.run.app`) under **Authorized JavaScript origins**.
3. Copy the Client ID (`xxxx.apps.googleusercontent.com`) and update the Cloud Run service:
```bash
gcloud run services update leonida-100-tracker \
  --region "$REGION" \
  --update-env-vars "GOOGLE_CLIENT_ID=YOUR_CLIENT_ID.apps.googleusercontent.com"
```

## 6. Verify Health
```bash
curl https://<YOUR-CLOUD-RUN-URL>/api/health
# Expected: {"ok":true,"storage":"firestore","googleAuthEnabled":true,"uptimeSec":...}
```
