// Add a lesson with one entry. See README.md for the field order and diagram types.
const papers = {
  '1409.0473': 'Bahdanau, Cho & Bengio · Neural Machine Translation by Jointly Learning to Align and Translate',
  '1502.03044': 'Xu et al. · Show, Attend and Tell',
  '1508.04025': 'Luong, Pham & Manning · Effective Approaches to Attention-based Neural Machine Translation',
  '1706.03762': 'Vaswani et al. · Attention Is All You Need',
  '1803.02155': 'Shaw, Uszkoreit & Vaswani · Self-Attention with Relative Position Representations',
  '1904.10509': 'Child et al. · Generating Long Sequences with Sparse Transformers',
  '1911.02150': 'Shazeer · Fast Transformer Decoding',
  '2001.04451': 'Kitaev, Kaiser & Levskaya · Reformer',
  '2004.05150': 'Beltagy, Peters & Cohan · Longformer',
  '2006.04768': 'Wang et al. · Linformer',
  '2006.16236': 'Katharopoulos et al. · Transformers are RNNs',
  '2007.14062': 'Zaheer et al. · Big Bird',
  '2009.14794': 'Choromanski et al. · Rethinking Attention with Performers',
  '2010.11929': 'Dosovitskiy et al. · An Image is Worth 16x16 Words',
  '2102.11174': 'Schlag, Irie & Schmidhuber · Linear Transformers Are Secretly Fast Weight Programmers',
  '2103.14030': 'Liu et al. · Swin Transformer',
  '2104.09864': 'Su et al. · RoFormer',
  '2108.12409': 'Press, Smith & Lewis · Train Short, Test Long',
  '2205.14135': 'Dao et al. · FlashAttention',
  '2305.13245': 'Ainslie et al. · GQA',
  '2405.04434': 'DeepSeek-AI · DeepSeek-V2',
  '2410.05258': 'Ye et al. · Differential Transformer',
  '2412.06464': 'Yang et al. · Gated Delta Networks',
  '2502.11089': 'Yuan et al. · Native Sparse Attention',
  '2505.06708': 'Qiu et al. · Gated Attention for Large Language Models',
  '2512.02556': 'DeepSeek-AI · DeepSeek-V3.2',
  'v4': 'DeepSeek-AI · DeepSeek-V4 technical report, §2.3',
  '2609.13141': 'Li et al. · SAS: Simple Attention Sparsification via End-to-End Optimization of Context Ranking',
  '2612.01823': 'Liu et al. · Dual-Band Attention'
};
const paperURL = k => k === 'v4' ? 'https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro/blob/main/DeepSeek_V4.pdf' : 'https://arxiv.org/abs/'+k;
const lessons=[];
let group;
function lesson(id,title,year,paper,kind,summary,problem,steps,formula,cost,trade,alias=''){
  lessons.push({id,title,year,paper,kind,summary,problem,steps:steps.split('|'),formula,cost,trade,alias,group});
}
group='Foundations';
lesson('self-attention','Self-Attention',2017,'1706.03762','self',
'Each token looks at every token in the same sequence to build a richer understanding of its context.',
'In “The cat purred because it felt safe,” the word “it” tells us very little on its own. How can a model connect it to “cat” several words away? Self-attention gives those two words a direct path to exchange information.',
'Create a query, key and value for each token. The query describes what it needs, the key describes what it offers and the value carries the information to pass along.|Compare one query with every key, including its own. Divide each dot product by the square root of the key width, then use softmax to turn scores into weights that sum to one.|Multiply each value by its weight and add the results. This gives the selected token a new representation. Repeat for every query in parallel.',
'Y = softmax(QKᵀ / √dₖ) V','O(n²) pairs',
'Doubling the sentence length gives four times as many pairs. Positions also need to be supplied separately for the model to distinguish different word orders.','dense full bidirectional transformer encoder');
lesson('scaled-dot-product','Scaled Dot-Product',2017,'1706.03762','scale',
'A scaled dot product measures how well a query matches a key while keeping the scores in a useful range.',
'With many independent, unit-variance coordinates, a dot product has variance proportional to the vector width. Very large scores can make softmax put nearly everything on one key and leave little gradient.',
'Multiply matching coordinates of a query and key, then sum them.|Divide by √dₖ, where dₖ is the number of coordinates. This keeps the typical score scale roughly constant as vectors get wider.|Apply any mask, normalize with softmax and use the weights to blend values.',
'sᵢⱼ = (qᵢ · kⱼ) / √dₖ','O(n²) pairs',
'Scaling controls the size of logits. It leaves the ranking of keys and the number of pairwise comparisons unchanged.','SDPA temperature scaling');
lesson('multi-head','Multi-Head Attention',2017,'1706.03762','mha',
'Several attention heads read the same sequence in parallel, each through its own learned projections.',
'One weighting mixes all useful clues into a single distribution. A pronoun may need a noun from earlier in the sentence as well as information from the verb beside it.',
'Project each token into a different query, key and value space for each head.|Run attention independently in each space. Heads can learn different patterns, although they need not specialize cleanly.|Concatenate the head outputs and apply a learned projection to mix their features.',
'Y = concat(head₁, …, headₕ) Wᴼ','h KV heads',
'Each head needs its own cached keys and values in the standard decoder design. Reading that cache can dominate generation time.','MHA multiple heads');
lesson('cross-attention','Cross-Attention',2017,'1706.03762','cross',
'Queries come from one sequence and look up information in another, such as a translation reading its source sentence.',
'When translating a sentence, the decoder needs to retrieve the relevant source words even if their order changes. The input and output may also have different lengths.',
'Turn the decoder states into queries. Each state represents the target prefix available at that step.|Project the encoder states into keys and values. Those states can represent text, image patches or audio.|Score each target query against the source keys and combine the source values. The resulting attention map can be rectangular.',
'Y = softmax(Qtarget Ksourceᵀ / √dₖ) Vsource','O(mn) pairs',
'Every target query may read every source token. A separate causal mask is normally applied in decoder self-attention to protect the target prefix.','encoder decoder multimodal translation');
lesson('causal','Causal Attention',2017,'1706.03762','causal',
'Each position can read itself and its past. Future tokens stay hidden, even when a whole training sentence is available.',
'The output at one position is trained to predict the next token. If it could read the next token directly, the model could copy the answer during training.',
'Compute query–key scores for the sequence.|Set positions to the right of the diagonal to negative infinity before softmax. Each row now has a different visible prefix.|Normalize over the visible prefix and mix only its values. During generation, keep previous keys and values for reuse.',
'sᵢⱼ = −∞ when j > i','n(n + 1) / 2 pairs',
'This permits parallel training on shifted targets. Generating a new sequence still depends on previous sampled tokens.','masked autoregressive GPT decoder triangular');
group='Early attention';
lesson('additive','Additive Attention',2014,'1409.0473','add',
'A small neural network learns which source words matter for the next translation step.',
'Early encoder–decoders squeezed a whole sentence into one fixed vector. Fine details could disappear, especially in longer sentences.',
'Project the previous decoder state and each encoder state into a shared space.|Add the two projections, pass them through tanh and score the result with a learned vector.|Normalize over source positions and blend encoder states into a fresh context vector for this decoding step.',
'sᵢⱼ = vᵀ tanh(Wq qᵢ + Wk kⱼ)','O(mn) scores',
'The learned projections handle different input widths. Evaluating a nonlinear network for every pair is more involved than one matrix multiplication.','Bahdanau alignment RNN soft');
lesson('hard','Hard Attention',2015,'1502.03044','hard',
'A model samples a single location to read, such as one image patch when producing a caption.',
'For a caption word like “sail,” averaging an entire scene can dilute a small detail. A discrete choice isolates one location.',
'Score candidate regions from the current caption state.|Turn the scores into probabilities and draw one location. A high probability makes a region more likely, without guaranteeing it wins.|Pass only that location’s value to the next computation. Repeat the sample to see other possible choices.',
'j ∼ Categorical(p),  y = vⱼ','1 selected value',
'Sampling is discrete. Learning where to look may need a high-variance gradient estimator, and scoring the candidates can still be expensive.','stochastic visual captioning');
lesson('multiplicative','Multiplicative Attention',2015,'1508.04025','mul',
'A decoder uses a dot product or a learned bilinear score to align with source states.',
'Comparing every target state with every source state through a small neural network adds work. Matrix multiplication can score many pairs at once.',
'Take the current decoder state as a query and source states as keys.|For Luong’s general score, transform a key with a matrix before taking the dot product. The simpler dot variant uses matching widths directly.|Apply softmax to the scores and compute a weighted context vector for the decoder.',
'sᵢⱼ = qᵢᵀ W kⱼ','O(mn) scores',
'The bilinear score avoids a pairwise nonlinear layer. Unscaled scores can become sharp at larger widths.','Luong dot general global');
group='Sparse attention';
lesson('strided','Strided Attention',2019,'1904.10509','stride',
'Short local links and regularly spaced long jumps connect distant parts of a sequence.',
'A dense layer compares every pair, even in highly regular data. A repeating pattern can cover distant positions with fewer links.',
'Give one head a short causal window.|Let another head visit every s-th position going backward. The diagram shows the union of their connections.|Stack layers so a local step and a strided jump can carry information between distant positions.',
'0 ≤ i − j < s  or  (i − j) mod s = 0','O(n√n) with s ≈ √n',
'The layout is predictable, but a useful token outside the pattern must travel through an intermediate position.','Sparse Transformer factorized');
lesson('lsh','LSH Attention',2020,'2001.04451','lsh',
'Reformer hashes similar vectors into buckets so each query searches a smaller set of candidates.',
'Finding the largest dot products by checking every pair already incurs the cost we want to avoid.',
'Use a shared query–key projection and a random hash that tends to put similar directions in the same bucket.|Sort the tokens by hash, split into chunks and attend within a limited neighborhood of sorted chunks.|Undo the sorting. Repeat with other hashes to reduce missed matches.',
'bucket(x) = argmax([xR, −xR])','O(n log n) for fixed rounds and chunk size',
'Similar items can land on opposite sides of a hash boundary. Sorting, extra rounds and chunk padding also cost time.','Reformer locality sensitive hashing');
lesson('sliding-window','Sliding Window',2020,'2004.05150','window',
'Each query reads a neighborhood around itself. Moving the query moves the window.',
'Most nearby words are useful for local syntax. Comparing every word with every distant word can be wasteful in long documents.',
'Choose how many positions on either side are visible. This example uses a two-sided encoder window.|Mask everything outside that band and normalize inside it.|Stack layers so information can move beyond a single window. A causal version would only look backward.',
'Allow j if |i − j| ≤ r','O(nw) for width w',
'A useful distant word can be completely invisible in one layer. Global tokens or alternating dense layers can shorten that path.','Longformer local banded SWA');
lesson('global-local','Global + Local',2020,'2004.05150','global',
'Longformer gives a few tokens full access while keeping the rest of the sequence local.',
'A question at the start of a document may need evidence from the last paragraph. A local window alone can take many layers to connect them.',
'Mark selected positions, such as question tokens, as global.|Let ordinary queries attend to their local window and every global position.|Let each global query read the whole document. The next layer can relay that information back to ordinary tokens.',
'local(i) ∪ G,  or all keys if i ∈ G','O(n(w + g))',
'Choosing global tokens takes task knowledge. Increasing their count gradually removes the savings.','Longformer global sparse');
lesson('bigbird','BigBird',2020,'2007.14062','bird',
'Random long-range links join local windows and global tokens to create shortcuts across a document.',
'A local window struggles to connect distant passages, and relying on a few global positions can bottleneck information.',
'Divide a long sequence into blocks and connect neighbors.|Reserve a few blocks for global communication.|Add random links to other blocks. The example treats each word as a block and fixes one draw for repeatability.',
'local(i) ∪ G ∪ random(i)','O(n) for fixed block budgets',
'Random links improve connectivity but may miss a particular passage. Block sparsity also needs suitable kernels to deliver speedups.','random block sparse');
group='Heads & memory';
lesson('multi-query','Multi-Query Attention',2019,'1911.02150','mqa',
'All query heads share a single set of keys and values, making the decoder cache much smaller.',
'At each generation step, a decoder reads old keys and values from memory. Repeating these reads for many independent heads can limit speed.',
'Keep a distinct query projection for each head.|Write one key and one value vector per new token, shared across all heads.|Each query still forms its own weights against those shared keys and reads the shared values.',
'headᵢ = Attention(Qᵢ, K, V)','1 KV head',
'Sharing cuts cache size by a factor of h at equal head width. It also reduces the freedom to learn distinct key and value representations.','MQA KV cache decoding');
lesson('flash','FlashAttention',2022,'2205.14135','flash',
'An exact attention algorithm processes small tiles on chip so the full score matrix never has to be stored in GPU memory.',
'A conventional implementation can spend more time writing and rereading big intermediate matrices than doing arithmetic.',
'Load a tile of queries, keys and values into fast on-chip memory.|Update each row’s running maximum, exponential sum and weighted value sum. Rescale older sums whenever the maximum increases.|Divide the final numerator by the denominator. Up to floating-point rounding, this matches dense softmax attention.',
'Y = softmax(QKᵀ / √dₖ) V','O(n²) pairs, O(n) extra memory at fixed width',
'The dense calculation still visits every pair. The savings come from how data moves and what gets materialized.','flash attention IO GPU kernel tiling online softmax');
lesson('grouped-query','Grouped-Query Attention',2023,'2305.13245','gqa',
'Each group of query heads shares one key–value head, trading a little flexibility for a smaller cache.',
'Multi-head attention stores many KV heads. Sharing just one pair across all queries can hurt quality. How much sharing is enough?',
'Split h query heads into g equal groups.|Compute one key and value stream per group and cache those g streams.|Every query uses the keys and values of its group, then all head outputs are concatenated and projected.',
'headᵢ = Attention(Qᵢ, Kgroup(i), Vgroup(i))','g KV heads',
'At a fixed head width, g groups use g/h of the multi-head KV cache. Real speedups also depend on how efficiently the kernel reuses cached data.','GQA MQA KV cache');
lesson('latent','Multi-Head Latent Attention',2024,'2405.04434','mla',
'DeepSeek-V2 stores a compact latent vector for each token instead of a full set of keys and values.',
'Even with head sharing, a long conversation creates a large cache. Can we store the common information behind many heads more compactly?',
'Project each token into a smaller joint key–value latent vector.|Cache the latent and a separate positional key for the rotary component.|Use learned projections to recover head-specific content. Efficient implementations can absorb some projections into adjacent operations.',
'c = Wdown x,  Kcontent = Wk c,  V = Wv c','One latent + a positional key per token',
'The latent width limits representational capacity. A smaller cache alone does not remove the need to score long contexts.','MLA DeepSeek low rank KV compression');
group='Linear & recurrent';
lesson('fast-weights','Fast Weights',1992,'2102.11174','fast',
'An early precursor to linear attention writes key–value associations into a small matrix that changes as the sequence arrives.',
'A network with fixed parameters needs a way to store temporary associations, such as a name and a number, while reading an example.',
'Generate a key and a value for the current item with a slower learned network.|Add their outer product to the temporary weight matrix. This changes the memory without taking a gradient step.|Read with a query vector. Each stored value contributes in proportion to how well its key matches the query.',
'Sₜ = Sₜ₋₁ + kₜ vₜᵀ,  yₜ = qₜᵀ Sₜ','Fixed-size matrix state',
'Similar keys interfere because their writes add together. The 2021 paper linked here explains the connection between 1990s fast weights and modern linear attention.','Schmidhuber associative memory 1990s');
lesson('linformer','Linformer',2020,'2006.04768','linformer',
'Learned projections combine many sequence positions into a short list of key and value slots.',
'An n by n attention matrix can contain redundant patterns. If the useful structure has low rank, a smaller set of slots may capture much of it.',
'Apply a learned projection along the sequence dimension to reduce n keys to r slots.|Project the values to the same number of slots, possibly with different weights.|Let every query attend to the compressed slots. A slot can mix information from many input positions.',
'Y = softmax(Q(EK)ᵀ / √dₖ) (FV)','O(nr) pairs',
'Compression can lose individual details. A projection spanning the full sequence also needs care to prevent future information leaking in a decoder.','low rank projection');
lesson('linear','Linear Attention',2020,'2006.16236','linear',
'A feature map lets the model collect key–value information first and answer queries from that shared summary.',
'Building a separate list of scores for every query costs quadratic work. Rearranging a factorizable similarity lets all queries reuse a small state.',
'Map each query and key into nonnegative features φ. This defines a new similarity φ(q)ᵀφ(k).|Accumulate outer products of key features and values in S, plus the sum of key features in z.|Read the matrix with the query features and divide by their dot product with z. Causal models accumulate only the prefix seen so far.',
'yᵢ = φ(qᵢ)ᵀ S / (φ(qᵢ)ᵀ z)','O(n) at fixed feature and value widths',
'The kernel changes the weighting rule. A finite state can blur specific associations, and wide feature maps increase the cost of each update.','kernel recurrent ELU');
lesson('performer','Performer',2020,'2009.14794','performer',
'Random features approximate the exponential similarity used in softmax attention so queries can reuse a shared summary.',
'Ordinary softmax does not factor into two small feature maps exactly for arbitrary inputs. A practical approximation needs to preserve sharp matches.',
'Draw random directions and construct positive features of the scaled queries and keys. FAVOR+ uses orthogonal random features to reduce variance.|Replace each exponential kernel score by an inner product of feature vectors.|Accumulate feature–value products and normalize the read, just as in linear attention.',
'exp(qᵀk / √dₖ) ≈ φ(q)ᵀφ(k)','O(n) at fixed feature count and width',
'Too few features can produce noisy weights. Increasing their count improves the approximation budget at the cost of more work and memory.','FAVOR+ random features');
lesson('gated-delta','Gated DeltaNet',2024,'2412.06464','delta',
'A recurrent matrix forgets stale information and corrects the value stored under a key.',
'Simply adding a new association leaves the old value in memory. If a customer changes address, the model should be able to replace that information.',
'Multiply the existing state by a learned decay gate to form a temporary state D.|Read D at the incoming key and compute the error between that prediction and the new value.|Write a fraction β of that error back along the key direction. A query can now retrieve the corrected association.',
'S = D + β k (vᵀ − kᵀD),  D = α Sprev','Fixed-size matrix state',
'Updates target specific keys, but overlapping key directions can still interfere. Decay may remove information that becomes useful later.','recurrent linear memory delta rule');
group='Position & vision';
lesson('relative','Relative Position',2018,'1803.02155','relative',
'A learned vector for the distance between two tokens changes how they interact.',
'Without position information, attention has no built-in way to tell whether a matching word appeared just before or far after the query.',
'Compute the signed distance between a query and a key.|Clip the distance to a chosen range and look up a learned vector for it.|Add that vector to the key before scoring. Shaw et al. also describe relative contributions to the values.',
'sᵢⱼ = qᵢᵀ(kⱼ + aⱼ₋ᵢ) / √dₖ','O(n²) dense pairs',
'Clipping shares parameters across long distances. Beyond the cutoff, the distance term cannot distinguish how much farther away a token is.','Shaw position encoding');
lesson('vision','Patch Attention',2020,'2010.11929','vit',
'A Vision Transformer treats image patches like tokens, letting distant regions exchange information in one layer.',
'An image contains far too many individual pixels for a full pixel-to-pixel map. Yet distant regions may belong to the same object.',
'Split the image into equal patches and project each flattened patch to a vector.|Add position information and, in the original classifier, prepend a learned class token.|Apply ordinary multi-head self-attention. A patch can read every other patch, and the class token can gather evidence across the image.',
'N = (height × width) / patch_size²','O(N²) patch pairs',
'Halving the patch side makes four times as many tokens and roughly sixteen times as many pairs. Smaller patches preserve finer details.','Vision Transformer ViT image');
lesson('swin','Shifted Windows',2021,'2103.14030','swin',
'Swin runs attention inside image windows and shifts their boundaries between successive layers.',
'Keeping windows fixed isolates neighboring patches on opposite sides of a boundary. Global attention becomes expensive at high resolution.',
'Partition the patch grid into non-overlapping windows and compute dense attention in each one.|Shift the partition by part of a window in the next layer. Mask wraparound so opposite image edges remain separate.|Repeat the two layouts so information can spread across the old boundaries.',
'visible(i,j) ⇔ window(i) = window(j)','O(Nw²) for w × w windows',
'The model needs multiple layers for long-range communication. Fixed window size keeps per-layer work linear in the number of patches.','Swin vision local');
lesson('rope','Rotary Embeddings',2021,'2104.09864','rope',
'RoPE rotates each query and key by its position, making their dot product sensitive to relative distance.',
'Two identical tokens at different positions may play different roles. A model needs an order signal that interacts directly with its content scores.',
'Pair neighboring coordinates in each query and key vector.|Rotate each pair through an angle proportional to its token position. Different pairs use different frequencies.|Take dot products. The shared part of the rotation cancels, leaving the relative angle between positions.',
'(Rᵢ q)ᵀ(Rⱼ k) = qᵀ Rⱼ₋ᵢ k','O(n) rotations at fixed width',
'RoPE changes scores while leaving the connectivity pattern intact. Behavior at positions beyond the training range depends on the frequencies and scaling.','RoPE RoFormer positional encoding');
lesson('alibi','ALiBi',2021,'2108.12409','alibi',
'A distance penalty in the attention scores gives each head a different preference for nearby tokens.',
'A learned position table has a finite length. A formula that works for any distance can help models handle contexts longer than those used in training.',
'Assign each head a fixed positive slope.|Subtract slope times backward distance from each allowed query–key score. Keep future keys masked.|Apply softmax. A large slope favors recent tokens while a small slope allows a longer reach.',
'sᵢⱼ = qᵢᵀkⱼ / √dₖ − mₕ(i − j),  j ≤ i','O(n²) dense pairs',
'A strong recency bias can suppress useful distant tokens. The penalty changes the ranking but does not skip comparisons.','linear bias train short test long');
group='Recent research';
lesson('differential','Differential Attention',2024,'2410.05258','diff',
'Subtracting two attention maps lets a head cancel a shared background signal.',
'Softmax assigns positive mass even to weak matches. Many small contributions from unrelated tokens can add distracting noise.',
'Project the same input into two query–key pairs and a common set of values.|Calculate two softmax distributions and subtract a learned multiple of the second from the first.|Use the signed result to mix values. The full architecture also normalizes and rescales the head output.',
'Y = (softmax(S₁) − λ softmax(S₂)) V','Two score maps',
'Negative coefficients are possible, and the total is 1 − λ. The second map can cancel useful evidence if the two distributions overlap too strongly.','Diff Transformer signed');
lesson('native-sparse','Native Sparse Attention',2025,'2502.11089','nsa',
'Three parallel paths read coarse summaries, selected blocks of detail and a short recent window.',
'Reading every past token at full resolution is expensive. A fixed pattern may overlook a distant detail the current query needs.',
'Compress token blocks and attend to these summaries for a broad view.|Use the compressed attention scores to choose blocks, then read their original tokens at full resolution.|Read a local window as a third path. Learned gates blend the three outputs for each query.',
'y = g₁ ycompressed + g₂ yselected + g₃ ylocal','Three independently normalized branches',
'Block selection is hardware-friendly but coarse. Compression and scoring still cost work, and relevant details can be missed in the selected branch.','NSA DeepSeek');
lesson('gated','Gated Attention',2025,'2505.06708','gate',
'A learned gate controls how much of a head’s output reaches the next projection.',
'Softmax must distribute all its weight somewhere. Sometimes a head has little useful information to contribute to the current token.',
'Compute ordinary scaled dot-product attention.|Project the current hidden state to gate logits and apply a sigmoid. Values fall between zero and one.|Multiply the attention output by the gate before the final projection. The gate may operate per head or per feature.',
'y = sigmoid(xWg) ⊙ Attention(Q, K, V)','Dense scores + output gate',
'A gate can suppress an unhelpful output. The attention computation still runs, and the gate introduces extra learned parameters.','sigmoid Qwen attention sinks');
lesson('deepseek-sparse','DeepSeek Sparse Attention',2025,'2512.02556','dsa',
'A lightweight indexer ranks past tokens before the main attention operation reads a short list.',
'When the context is large, a full-width attention head spends much of its time comparing a query with irrelevant tokens.',
'Use small indexer projections to estimate the relevance of positions in the prefix.|Choose the highest-scoring k positions for each query.|Gather the selected entries and run the main attention calculation only over that set.',
'Jᵢ = topk(index(qᵢ, K)),  yᵢ = Attn(qᵢ, Kⱼ, Vⱼ) for j ∈ Jᵢ','k main reads per query + indexing',
'The indexer still scores the history and can miss useful tokens. Counting only the main k reads understates total cost.','DSA V3.2 Lightning Indexer');
lesson('hybrid','Hybrid Compressed Attention',2026,'v4','hybrid',
'DeepSeek-V4 interleaves two ways of reading compressed history while keeping a recent window at full detail.',
'Scanning a million raw entries per query is expensive. Very aggressive compression alone may erase the detail required to answer a specific question.',
'Keep recent tokens available directly in a local window.|In compressed sparse attention (CSA) layers, create moderately compressed summaries and select relevant ones with an indexer.|In heavily compressed attention (HCA) layers, read all the much coarser summaries. The model alternates layer types across its depth.',
'CSA: window ∪ top-k summaries    HCA: window ∪ coarse summaries','Local reads + a compressed history',
'Coarse summaries cannot preserve every token. CSA also spends work on ranking. The two paths illustrated here belong to different layers.','DeepSeek V4 CSA HCA');
lesson('sas','Simple Attention Sparsification',2026,'2609.13141','sas',
'A trainable selector learns which context to keep from the model’s prediction loss.',
'A hard top-k decision blocks gradients through the ranking step. Copying dense attention weights may teach a selector to imitate a ranking that is suboptimal for the final prediction.',
'Score earlier context units while retaining the current block.|During training, inject continuous selector gates into the attention logits so the prediction loss can adjust the ranking.|At inference, spend a fixed budget on the highest-ranked history and keep the current block visible.',
'training score = attention logit + log(gate)','Selected history + current block',
'Training requires a differentiable path for selector scores. An aggressive inference budget can still drop relevant history.','SAS sparsification selector preprint');
lesson('dual-band','Dual-Band Attention',2026,'2612.01823','dual',
'Two sampling bands estimate which blocks of attention are worth computing in full.',
'A single pattern of samples can systematically miss important stripes of a score matrix. Evaluating the entire matrix to find those stripes would defeat the saving.',
'Sample two complementary bands inside small patches to estimate their score patterns.|Apply causal masking and normalization, aggregate the estimated mass per block and retain blocks up to a cumulative mass target.|Run the sparse attention kernel on the retained blocks. No selector training is required.',
'Keep ranked blocks until estimated mass ≥ τ','Sampled estimates + retained blocks',
'The estimate can overlook a sharp match. Higher thresholds retain more blocks and reduce the potential speedup. This is a recent preprint.','DBA block sparsity preprint');
const glossary = {
'Attention head':'One set of projections and a weighting operation. Several heads can read different information from the same input.',
'Attention mask':'A rule that determines which pairs are allowed. A blocked key has exactly zero weight after masked softmax.',
'Context vector':'The result of combining values for one query. It carries information retrieved from the available tokens.',
'Dot product':'Multiply matching coordinates of two vectors and sum them. For [2, 1] and [3, 4], the result is 2 × 3 + 1 × 4 = 10.',
'Embedding':'A vector that represents a token. The initial embedding can be updated by many layers of attention and other operations.',
'Gate':'A learned multiplier that lets some information through and suppresses the rest.',
'Key (K)':'A vector that describes what a position can be matched on. A query is compared with candidate keys.',
'KV cache':'Keys and values saved from earlier decoder steps. Reusing them avoids recomputing old projections as a sequence grows.',
'Logit':'A raw score before normalization. For example, softmax turns logits [0, 1] into weights near [0.27, 0.73].',
'Projection':'A learned transformation, often a matrix multiplication, that changes the features or width of a vector.',
'Query (Q)':'The vector that describes what a position is looking for. Each row in a standard attention matrix belongs to one query.',
'Softmax':'Exponentiate the scores and divide by their sum. This makes the weights positive and gives the row a total of one. A masked score of negative infinity gets zero.',
'Token':'One input unit. A tokenizer may split a word into several pieces. In a vision model, a token might represent an image patch.',
'Value (V)':'The information retrieved from a position. The key helps determine its weight, and the value is what gets mixed into the result.',
'Weight':'A coefficient multiplying a value. A large attention weight alone does not establish why a model made a prediction.'
};
if(typeof module !== 'undefined') module.exports={lessons,papers,glossary};
