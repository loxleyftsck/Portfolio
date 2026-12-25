// Pin each excerpt to the revision used for this portfolio. No GitHub API calls at runtime.
const revisions = {
  'transit-demand': 'f4b817a09e020d596f500c46a912a878966dbfd2',
  'rl-minigrid': '56e405ec3641e8b1b9dcd7e32a674ef8590b98d5',
  'caiss': 'e35e6015cd18f4b8e72bfce3636f786df58d4f9f',
  'stockflowml': '603b93bf7f447846d84e313089bfc9adbfb5998f',
  'microllm': 'd288017081600a217b8c722e10c17bc558cd1438',
  'ritma': 'd926d370847003f0a1f6d4a20a2e401a10f6f3c1',
  'careeros': '2529dec2d1b8cdc136a17a5aa738d94be649c9bb',
  'carl-dtn': '59bb8ba5611381c1e67b8b4cb5ce5b7297282f38',
  'karsahire': 'fc58505e46d9108d0f6c8cd59f40a88d85fca217',
  'bonku': '18d1d6fa7f9948309154ad099f6eef679b2c4de7',
  'live-stt-lab': 'c404e52863e02d8bfe1ff3523bcd7aca2fcc2bba',
  'luminawall': 'ac879f22c5d27d442120e36b9d775ca9f30a97bb',
  'nexscan': '20dd708d8c29f591ce7a6af69b1e664e5b5cedfc',
  'bnb-staking': 'ca74d1d2904279620466884e5af87d71c6792d19',
  'indogovrag': 'bd3324eb689eecb6a7e06fe50980d2b7b7ef2c91',
};

export interface SkillExample {
  skill: string;
  projectId: keyof typeof revisions;
  summary: string;
  file: string;
  firstLine: number;
  code: string;
  range?: [number, number];
  cell?: number;
  dataset?: string;
}

export function sourceLink(example: SkillExample, repo: string) {
  if (example.file.startsWith('/')) return example.file;
  const anchor = example.range ? '#L' + example.range[0] + '-L' + example.range[1] : '';
  return repo + '/blob/' + revisions[example.projectId] + '/' + example.file + anchor;
}

export const skillGroups: { label: string; skills: SkillExample[] }[] = [
  {
    label: 'AI / ML',
    skills: [
      {
        skill: 'LightGBM', projectId: 'transit-demand',
        summary: 'I forecast subway ridership one hour ahead across 428 stations. Mean absolute error fell from 42.24 entries with the previous-week baseline to 25.06.',
        file: 'src/train.py', firstLine: 77, range: [77, 86],
        code: "model = lgb.LGBMRegressor(**params)\nmodel.fit(\n    Xtr, ytr,\n    eval_set=[(Xval, yval)],\n    eval_metric=\"mae\",\n    categorical_feature=CATEGORICAL_COLS,\n    callbacks=[lgb.early_stopping(EARLY_STOPPING_ROUNDS, verbose=False)],\n)",
      },
      {
        skill: 'FAISS', projectId: 'careeros',
        summary: 'I indexed job descriptions as normalized vectors. CareerOS searches that index with a candidate’s profile to find the closest roles.',
        file: 'engine/scoring/embedding_matcher.py', firstLine: 25, range: [10, 37],
        code: "embeddings = self.model.encode(texts, convert_to_numpy=True)\nnormalized_embeddings = self._normalize(embeddings)\nself.index.add(normalized_embeddings)",
      },
      {
        skill: 'LangChain', projectId: 'indogovrag',
        summary: 'In the original IndoGovRAG evaluation script, I connected a local Ollama model and Hugging Face embeddings to RAGAS. The Acuan web demo uses a separate keyword search.',
        file: 'scripts/evaluate_ragas.py', firstLine: 35, range: [20, 42],
        code: "ollama_llm = Ollama(model=OLLAMA_MODEL)\nevaluator_llm = LangchainLLMWrapper(ollama_llm)\n\n# Use local embeddings (same as semantic cache)\nembeddings = HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL)\nevaluator_embeddings = LangchainEmbeddingsWrapper(embeddings)",
      },
      {
        skill: 'Ollama', projectId: 'ritma',
        summary: 'For LUNARA’s optional local assistant, I used Ollama to classify each question. The app accepts only topics on its allowed list.',
        file: 'backend/companion.mjs', firstLine: 137, range: [115, 141],
        code: "if (!response.ok) return null;\nconst result = await response.json();\nconst { topic } = JSON.parse(result.message.content);\nreturn allowedTopics.includes(topic) ? topic : null;",
      },
      {
        skill: 'PyTorch', projectId: 'rl-minigrid',
        summary: 'I built a recurrent policy that carries information between steps. An LSTM processes the agent’s limited view of the grid before a linear layer projects its features.',
        file: 'src/agents/lstm_policy.py', firstLine: 28, range: [28, 41],
        code: "self.lstm = nn.LSTM(\n    input_size=self.input_size,\n    hidden_size=lstm_hidden_size,\n    num_layers=1,\n    batch_first=True\n)",
      },
      {
        skill: 'XGBoost', projectId: 'caiss',
        summary: 'I configured separate classifiers to predict the page type and how long a cached result should stay valid. Each model uses a different tree depth.',
        file: 'src/ml/context_classifier.py', firstLine: 29, range: [28, 36],
        code: "\"page_type\": XGBClassifier(\n    n_estimators=100, max_depth=6, learning_rate=0.1, random_state=42\n),",
      },
      {
        skill: 'Q-Learning', projectId: 'carl-dtn',
        summary: 'I updated the routing score for each potential relay using its encounter history, the current transfer opportunity and the value of future hops.',
        file: 'src/reinforcementLearning_ContextAware/QTableUpdateStrategy.java', firstLine: 52, range: [39, 55],
        code: "double reward = calculateReward(ensNeighbor, destinationId);\ndouble maxQ = qtable.getMaxQvalue(destinationId, ensNeighbor);\ndouble newQ = ALPHA * (reward + GAMMA * fuzzOpp * maxQ) + (1 - ALPHA) * qCurrent;\nqtable.updateQvalue(destinationId, nextHop, newQ);",
      },
      {
        skill: 'PPO', projectId: 'rl-minigrid',
        summary: 'I trained a MiniGrid baseline with PPO. Callbacks periodically save the policy and evaluate how well it navigates with a limited view.',
        file: 'src/training/train_baseline.py', firstLine: 91, range: [66, 98],
        code: "model.learn(\n    total_timesteps=config[\"training\"][\"total_timesteps\"],\n    callback=[checkpoint_callback, eval_callback],\n    progress_bar=True\n)",
      },
    ],
  },
  {
    label: 'Backend',
    skills: [
      {
        skill: 'Python', projectId: 'karsahire',
        summary: 'I wrote a CV scoring function that weights each hiring criterion. A partial match earns half credit, and the function returns the supporting text with the score.',
        file: 'matching.py', firstLine: 607, range: [600, 615],
        code: "match_value = {\n    \"matched\": 1.0,\n    \"partial\": 0.5,\n    \"unknown\": 0.0,\n    \"needs_verification\": 0.0,\n}[result[\"result\"]]",
      },
      {
        skill: 'FastAPI', projectId: 'careeros',
        summary: 'The interview coaching endpoint checks for an active profile and a saved job. If either is missing, it returns a 404 before calling the coach.',
        file: 'backend/api.py', firstLine: 155, range: [151, 161],
        code: "profile = db.get_profile()\nif not profile:\n    raise HTTPException(status_code=404, detail=\"No active profile\")\njob = db.get_job(job_id)\nif not job:\n    raise HTTPException(status_code=404, detail=f\"Job {job_id} not found\")\nreturn coach_for_job(job, profile)",
      },
      {
        skill: 'Go', projectId: 'nexscan',
        summary: 'I wrote a JSON exporter that works with any Go writer. It formats the report and returns encoding errors with context.',
        file: 'internal/report/json.go', firstLine: 39, range: [39, 44],
        code: "encoder := json.NewEncoder(w.writer)\nencoder.SetIndent(\"\", \"  \")\n\nif err := encoder.Encode(report); err != nil {\n  return fmt.Errorf(\"encoding JSON report: %w\", err)\n}",
      },
      {
        skill: 'Node.js', projectId: 'ritma',
        summary: 'I instrumented the Node.js request handler to record each route, HTTP status and elapsed time when the response finishes.',
        file: 'server.mjs', firstLine: 30, range: [26, 52],
        code: "const started = performance.now();\nresponse.once('finish', () => logRequest({\n  event:'http_request', route, status:response.statusCode,\n  duration_ms:Number((performance.now() - started).toFixed(1)),\n}));",
      },
      {
        skill: 'PostgreSQL', projectId: 'bonku',
        summary: 'I added row-level policies to the transactions table. The read policy compares the signed-in user’s ID with the owner of each record.',
        file: 'supabase/migrations/001_initial_schema.sql', firstLine: 60, range: [59, 75],
        code: "ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY \"Users can view own transactions\"\n  ON public.transactions FOR SELECT\n  USING (auth.uid() = user_id);",
      },
      {
        skill: 'Redis', projectId: 'microllm',
        summary: 'I made the response cache optional. The server builds a key from the prompt and settings, then stores the serialized reply with an expiry time.',
        file: 'backend/cache.py', firstLine: 94, range: [65, 96],
        code: "key = self._generate_key(prompt, **kwargs)\nvalue = json.dumps(response)\nself.redis_client.setex(key, self.ttl, value)",
      },
    ],
  },
  {
    label: 'Frontend',
    skills: [
      {
        skill: 'React', projectId: 'live-stt-lab',
        summary: 'I built a hook to keep provisional text separate from completed captions. It also tracks latency as each speech adapter streams updates.',
        file: 'src/useLab.ts', firstLine: 19, range: [17, 31],
        code: "const [phase, setPhase] = useState<Phase>('Idle');\nconst [captions, setCaptions] = useState<Caption[]>([]);\nconst [interim, setInterim] = useState('');\nconst [timing, setTiming] = useState<Timing>(emptyTiming);",
      },
      {
        skill: 'TypeScript', projectId: 'live-stt-lab',
        summary: 'I defined one callback interface for speech providers. Both adapters report connection changes, partial text, completed captions and timing in the same format.',
        file: 'src/provider.ts', firstLine: 12, range: [12, 19],
        code: "export interface Callbacks {\n  connection: (value: Connection) => void;\n  phase: (value: Phase) => void;\n  transcript: (final: CaptionResult[], interim: string) => void;\n  timing: (value: Timing) => void;\n  comparison?: (value: LiveComparison) => void;\n  end: (error?: string) => void;\n}",
      },
      {
        skill: 'Next.js', projectId: 'luminawall',
        summary: 'I gave the wallpaper editor its own route in the App Router, with a dedicated page title and canonical URL for sharing.',
        file: 'app/studio/page.tsx', firstLine: 1, range: [1, 4],
        code: "import type {Metadata} from \"next\";\nimport StudioPage from \"@/components/StudioPage\";\nexport const metadata:Metadata={title:\"Wallpaper Studio\",alternates:{canonical:\"/studio\"}};\nexport default function Page(){return <StudioPage/>;}",
      },
      {
        skill: 'Tailwind CSS', projectId: 'bonku',
        summary: 'I made the sidebar a toggleable menu on small screens. A tap on the backdrop closes it, and the layout hides that backdrop on larger screens.',
        file: 'components/shared/Sidebar.tsx', firstLine: 44, range: [33, 57],
        code: "{isOpen && (\n    <div\n        className=\"fixed inset-0 bg-black/50 z-40 lg:hidden\"\n        onClick={() => setIsOpen(false)}\n    />\n)}",
      },
      {
        skill: 'Vite', projectId: 'live-stt-lab',
        summary: 'I configured two optional WebSocket proxies for the speech adapters. The same routes work in the development server and local preview.',
        file: 'vite.config.ts', firstLine: 7, range: [5, 12],
        code: "const proxy = {\n  ...(env.STT_ADAPTER_A_URL ? { '/api/adapter-a': { target: env.STT_ADAPTER_A_URL, ws: true } } : {}),\n  ...(env.STT_ADAPTER_B_URL ? { '/api/adapter-b': { target: env.STT_ADAPTER_B_URL, ws: true } } : {}),\n};",
      },
    ],
  },
  {
    label: 'MLOps',
    skills: [
      {
        skill: 'MLflow', projectId: 'transit-demand',
        summary: 'I recorded the validation errors and best training iteration for each trial. That let me compare ridership forecasts across runs.',
        file: 'src/train.py', firstLine: 86, range: [76, 90],
        code: "mae = mean_absolute_error(yval, preds)\nrmse = mean_squared_error(yval, preds) ** 0.5\nmlflow.log_metric(\"val_mae\", mae)\nmlflow.log_metric(\"val_rmse\", rmse)\nmlflow.log_metric(\"best_iteration\", model.best_iteration_)",
      },
      {
        skill: 'DVC', projectId: 'stockflowml',
        summary: 'I declared the model training stage and its dependencies, from feature data to evaluation code. DVC tracks the model and metrics as outputs.',
        file: 'dvc.yaml', firstLine: 22, range: [13, 32],
        code: "train_model:\n  cmd: python -m pipelines.train_pipeline --model logistic\n  deps:\n    - src/models/train.py\n    - src/evaluation/evaluate.py\n    - data/processed/${DEFAULT_TICKER:-BBCA.JK}_processed.csv",
      },
      {
        skill: 'Docker', projectId: 'microllm',
        summary: 'I configured the inference container to run under a dedicated user and check the API’s health every 30 seconds.',
        file: 'Dockerfile', firstLine: 53, range: [50, 68],
        code: "USER microllm\n\n# Health check\nHEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \\\n    CMD curl -f http://localhost:8000/health || exit 1",
      },
      {
        skill: 'GitHub Actions', projectId: 'stockflowml',
        summary: 'I added a quick training run to continuous integration. The workflow checks that the metrics report exists and uploads the validation artifacts.',
        file: '.github/workflows/ci.yml', firstLine: 107, range: [107, 126],
        code: "- name: Run quick validation\n  run: |\n    echo \"Running quick pipeline validation...\"\n    python -m pipelines.train_pipeline --model logistic",
      },
      {
        skill: 'Optuna', projectId: 'transit-demand',
        summary: 'I tuned the tree depth, leaf count and learning rate on validation data. Each trial samples its own settings for the ridership model.',
        file: 'src/train.py', firstLine: 61, range: [61, 70],
        code: "def objective(trial: optuna.Trial) -> float:\n    params = {\n        \"num_leaves\": trial.suggest_int(\"num_leaves\", 15, 255),\n        \"max_depth\": trial.suggest_int(\"max_depth\", 3, 12),\n        \"learning_rate\": trial.suggest_float(\"learning_rate\", 0.01, 0.3, log=True),",
      },
    ],
  },
  {
    label: 'Data / Research',
    skills: [
      {
        skill: 'Pandas', projectId: 'transit-demand',
        summary: 'I loaded the training and validation periods from separate Parquet files, then split each data frame into ridership targets and features.',
        file: 'src/train.py', firstLine: 51, range: [51, 59],
        code: "def load_train_val() -> tuple[pd.DataFrame, pd.DataFrame]:\n    train = pd.read_parquet(PROCESSED_DIR / \"train.parquet\")\n    val = pd.read_parquet(PROCESSED_DIR / \"val.parquet\")\n    return train, val",
      },
      {
        skill: 'NumPy', projectId: 'transit-demand',
        summary: 'I subtracted model predictions from recorded entries and calculated absolute error for each observation, so I could compare models across stations.',
        file: 'src/benchmark_chronos_patchtst.py', firstLine: 61, range: [59, 73],
        code: "for model, column in MODEL_COLUMNS.items():\n    err = frame[\"entries\"].to_numpy() - frame[column].to_numpy()\n    frame_err = frame[[\"station_complex_id\"]].copy()\n    frame_err[\"absolute_error\"] = np.abs(err)",
      },
      {
        skill: 'NetworkX', projectId: 'carl-dtn',
        summary: 'This follow-up analysis maps the CARL-DTN contact trace as an undirected graph. Its 41 nodes form one connected component with 793 distinct pairs.',
        file: '/evidence/carl-contacts.py', firstLine: 17, dataset: 'Haggle3-Infocom5.csv',
        code: "graph = nx.Graph()\nfor event in events:\n    if not event.strip():\n        continue\n    _, kind, a, b, state = event.split()\n    if kind == \"CONN\" and state == \"up\" and a != b:\n        graph.add_edge(a, b)\nreturn graph",
      },
      {
        skill: 'Jupyter', projectId: 'transit-demand',
        summary: 'I used a notebook to compare weekday and weekend ridership by hour, build a day-by-hour heatmap and rank stations by passenger volume.',
        file: 'notebooks/01_eda.ipynb', firstLine: 1, cell: 3,
        code: "hourly = (\n    df.group_by([\"hour_of_day\", \"is_weekend\"])\n    .agg(pl.col(\"entries\").mean().alias(\"avg_entries\"))\n    .sort([\"is_weekend\", \"hour_of_day\"])\n    .to_pandas()\n)",
      },
      {
        skill: 'THE ONE Simulator', projectId: 'carl-dtn',
        summary: 'I configured six groups of simulated devices with a shared routing policy, message lifetime and buffer capacity to study intermittent connections.',
        file: 'src/ContextAwareGroupRLMBM_settings.txt', firstLine: 26, range: [21, 38],
        code: "Group.bufferSize = 10M\nGroup.msgTtl = 240\nGroup.waitTime = 0, 60\nGroup.nrofInterfaces = 1\nGroup.interface1 = btInterface\nGroup.speed = 0.5, 1.5",
      },
    ],
  },
  {
    label: 'Platforms',
    skills: [
      {
        skill: 'Java', projectId: 'carl-dtn',
        summary: 'I implemented the router’s connection event handler. It identifies the neighboring device and retrieves its encounter history when the connection changes.',
        file: 'src/routing/contextAware/ContextAwareRLRouter.java', firstLine: 160, range: [157, 166],
        code: "DTNHost host = getHost();\nDTNHost neighbor = con.getOtherNode(getHost());\nContextAwareRLRouter neighborRouter = (ContextAwareRLRouter) neighbor.getRouter();\nEncounteredNodeSet neighborENS = neighborRouter.getEncounteredNodeSet();",
      },
      {
        skill: 'Solidity', projectId: 'bnb-staking',
        summary: 'I implemented staking on the BNB testnet. The contract checks the minimum deposit, updates the account and pool balances, then emits a staking event.',
        file: 'contracts/StakingPool.sol', firstLine: 70, range: [56, 77],
        code: "staker.stakedAmount += amount;\nstaker.lastStakeTime = block.timestamp;\nstaker.rewardDebt = 0; // Reset after claiming\n\n_totalStaked += amount;\n\nemit Staked(msg.sender, amount, block.timestamp);",
      },
      {
        skill: 'Hardhat', projectId: 'bnb-staking',
        summary: 'I deployed fresh token and staking contracts for each test, then checked the token address, starting rate and initial balance.',
        file: 'test/StakingPool.test.js', firstLine: 37, range: [12, 53],
        code: "describe(\"Deployment\", function () {\n    it(\"Should set correct staking token\", async function () {\n        expect(await stakingPool.stakingToken()).to.equal(await myToken.getAddress());\n    });\n\n    it(\"Should set correct initial APR\", async function () {\n        expect(await stakingPool.getAPR()).to.equal(INITIAL_APR);\n    });",
      },
      {
        skill: 'Electron', projectId: 'caiss',
        summary: 'I made the desktop window reopen at its saved size, with minimum dimensions that keep the interface usable.',
        file: 'desktop/electron/main.js', firstLine: 84, range: [82, 99],
        code: "const bounds = store.get('windowBounds');\n\nmainWindow = new BrowserWindow({\n    width: bounds.width,\n    height: bounds.height,\n    minWidth: 800,\n    minHeight: 600,",
      },
      {
        skill: 'Supabase', projectId: 'bonku',
        summary: 'I used the Supabase client to fetch the newest transactions first. Users can narrow the results by date, category or transaction type.',
        file: 'app/api/transactions/route.ts', firstLine: 17, range: [6, 33],
        code: "let query = supabase\n  .from(\"transactions\")\n  .select(\"*\")\n  .order(\"date\", { ascending: false });",
      },
    ],
  },
];
