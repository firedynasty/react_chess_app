# Function map

1250 functions in 35 files, from commit 17eaa28. Line numbers go stale as files change.
Names and lines come from a parser. Descriptions were written by qwen3.8:27b-mlx from the first part of each function and are not all checked.
Not covered: react-chat-report-viewer, src, documentation, rag_chess, example/feature/demo folders, vendored libraries, JavaScript held inside Python strings, and loadfromfen_build_textarea.js (does not parse).

## Build order

Proposed steps for building up from the board. Not started, and open to change.

1. Board with legal moves, flip and reset
2. Load FEN or PGN, and step forward and back
3. Move tree with variations and comments
4. Stockfish eval for the current position

## Files

- index.html: 711
- play-vs-ai.html: 117
- fenBuilder.html: 59
- puzzles.html: 46
- chess-rag/lichess_report.py: 27
- chess_coach_cli.py: 27
- chess-rag/report.py: 26
- chess-rag/ingest.py: 21
- textReformatter.html: 20
- ai_comment_pgns.py: 17
- fetch_and_analyze.py: 15
- chess-rag/lichess_ingest.py: 13
- chesscom_analyzer.py: 12
- server.js: 12
- create_rag_from_text.py: 11
- chess-rag/lichess_tree_engine.py: 10
- chess-rag/lichess_tree_viz.py: 10
- chess-rag/tree_engine.py: 10
- chess-rag/tree_viz.py: 10
- analysis_chess.js: 9
- chess-rag/annotate.py: 9
- stockfish_add_variation.py: 8
- api/lichess.py: 7
- chess-rag/eco_explorer.py: 7
- api/rag-chess.py: 6
- chess_grab_five_games.py: 6
- chess_chat_openai.py: 4
- api/lines.js: 3
- build_pgn_library.py: 3
- generate_preloaded_chess.py: 3
- previous_analyze_game.js: 3
- sort_pgn_by_annotation.py: 3
- api/puzzles.js: 2
- pgn_single_line.html: 2
- api/chat.js: 1

## ai_comment_pgns.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 52-54 | `_get(url, timeout)` |  | Fetches JSON data from a URL with a specified timeout. |
| 57-78 | `pick_backend(host, model)` |  | Selects an Ollama backend host and model based on availability and preferences. |
| 58-69 | `choose(url, timeout, preferred)` | pick_backend | Selects the best available model from a host, preferring Qwen variants. |
| 81-94 | `ask(backend, prompt)` |  | Sends a prompt to the backend and returns the cleaned AI response. |
| 98-100 | `clean(comment)` |  | Removes evaluation and clock tags from a comment, normalizing whitespace. |
| 103-105 | `is_opening_note(node)` |  | Detects if a node's comment is an opening label rather than a real comment. |
| 108-113 | `main_line(game)` |  | Extracts the main line of moves from a chess game object. |
| 119-123 | `label(node)` |  | Formats a move node with move number, SAN notation, and NAG marks. |
| 126-128 | `key_of(node)` |  | Generates a move number key for a node based on its parent's board. |
| 131-132 | `has_comments(game)` |  | Checks if a game has meaningful comments on its main line. |
| 135-142 | `eval_drop(node)` |  | Calculates centipawn loss for a move based on evaluation tags. |
| 145-147 | `movetext(game)` |  | Exports a chess game to PGN string format with variations and comments. |
| 150-151 | `bare(node)` |  | Checks if a node lacks a real comment or is an opening note. |
| 154-175 | `graft(game, reply, only)` |  | Attaches AI-generated comments to matching main-line moves in a game. |
| 187-197 | `prompt_for(game, batch)` |  | Constructs a prompt for the AI to comment on specific game moves. |
| 201-241 | `comment_game(game, backend, mode, dry_run, name)` |  | Comments on a game using AI, handling variations and key moves. |
| 245-304 | `main()` |  | Parses command-line arguments for the PGN annotation script. |

## analysis_chess.js

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 15-48 | `pgnToUci(pgn)` |  | Converts a PGN string to an array of UCI move strings. |
| 55-64 | `extractUciMoves(chess)` |  | Extracts UCI move strings from a chess.js game history. |
| 71-97 | `cleanPgn(pgn)` |  | Cleans a PGN string by removing annotations, comments, and variations. |
| 104-152 | `parseGame(pgn)` |  | Parses a PGN string into game data including moves and headers. |
| 160-176 | `sanToUci(fen, san)` |  | Converts a SAN move to UCI format given a FEN position. |
| 184-202 | `uciToSan(fen, uci)` |  | Converts a UCI move to SAN format given a FEN position. |
| 209-214 | `isValidFen(fen)` |  | Validates a FEN string using the chess.js library. |
| 221-236 | `getLegalMoves(fen)` |  | Returns legal moves in SAN and UCI formats for a FEN position. |
| 243-247 | `formatMoveNumber(plyIndex)` |  | Formats a ply index into a standard move number notation. |

## api/chat.js

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 6-86 | `handler(req, res)` |  | Handles API requests for chat, setting CORS and routing methods. |

## api/lichess.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 26-38 | `extract_game_id(raw)` |  | Extracts an 8-character Lichess game ID from a URL or string. |
| 41-46 | `fetch_game_pgn(game_id)` |  | Fetches PGN text for a specific Lichess game ID. |
| 49-61 | `fetch_user_games_pgn(username, max_games)` |  | Fetches concatenated PGN text for a user's Lichess games. |
| 65-68 | `send_cors_headers(self)` | handler | Sends standard CORS headers for HTTP responses. |
| 70-73 | `do_OPTIONS(self)` | handler | Handles HTTP OPTIONS requests by sending CORS headers and status. |
| 75-80 | `_send_json(self, status, data)` | handler | Sends a JSON response with a status code and data. |
| 82-142 | `do_GET(self)` | handler | Handles GET requests to fetch Lichess game PGNs by ID or user. |

## api/lines.js

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 39-52 | `checkAccessCode(req, res)` |  | Validates an access code from headers or body for write operations. |
| 55-60 | `badName(name)` |  | Validates a name, rejecting empty or all-digit strings. |
| 62-208 | `handler(req, res)` |  | Handles API requests for lines, managing Supabase interactions and CORS. |

## api/puzzles.js

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 34-47 | `checkAccessCode(req, res)` |  | Validates an access code from headers or body for write operations. |
| 49-169 | `handler(req, res)` |  | Handles API requests for puzzles, managing Supabase interactions and CORS. |

## api/rag-chess.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 19-96 | `call_llm(messages, system_prompt, api_key, model, provid...)` |  | Calls OpenAI or Anthropic LLM APIs with messages and system prompts. |
| 117-120 | `send_cors_headers(self)` | handler | Sends standard CORS headers for HTTP responses. |
| 122-125 | `do_OPTIONS(self)` | handler | Handles HTTP OPTIONS requests by sending CORS headers and status. |
| 127-137 | `do_GET(self)` | handler | Handles GET requests to return a health check status. |
| 139-201 | `do_POST(self)` | handler | Handles POST requests, parsing JSON body and routing to LLM. |
| 140-145 | `send_json_response(status_code, data)` | do_POST | Sends a JSON response with a status code and data. |

## build_pgn_library.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 22-24 | `header(pgn, tag)` |  | Extracts a specific tag value from a PGN string. |
| 31-44 | `split_games(text)` |  | Splits multi-game PGN text into individual game strings. |
| 47-76 | `main()` |  | Processes PGN files from a folder to build a game library. |

## chess-rag/annotate.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 62-69 | `find_stockfish()` |  | Locates a Stockfish binary in common system paths. |
| 72-77 | `_fmt_eval(cp_white)` |  | Formats a centipawn score as a PGN evaluation string. |
| 80-81 | `_has_engine_analysis(pgn_text)` |  | Checks if PGN text contains an existing engine analysis tag. |
| 88-144 | `annotate_pgn(engine, pgn_text, depth)` |  | Annotates a PGN with engine analysis along the main line. |
| 97-99 | `evaluate(board)` | annotate_pgn | Evaluates a chess board position using the engine at a given depth. |
| 151-181 | `_annotate_worker(paths, depth, sf_path, sf_threads, counter, cou...)` |  | Worker function to annotate PGN files using a Stockfish engine. |
| 184-222 | `annotate_files(paths, depth, parallel, sf_threads)` |  | Annotates PGN files with engine analysis, handling parallel processing. |
| 229-262 | `build_tree(pgn_dir)` |  | Merges PGNs, builds a position tree, and generates a visualization. |
| 269-310 | `main()` |  | Parses arguments and runs the PGN annotation and tree building pipeline. |

## chess-rag/eco_explorer.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 39-41 | `_fen_to_key(fen)` |  | Creates a position key from a FEN by stripping move counters. |
| 44-53 | `_parse_moves(moves_str)` |  | Parses a move string into a list of individual SAN moves. |
| 56-74 | `fetch_upstream_moves()` |  | Fetches ECO opening move sequences from GitHub and maps them to FENs. |
| 77-113 | `augment_eco_cache(cache_path, force_refresh)` |  | Ensures the ECO cache includes move sequences for all entries. |
| 116-127 | `build_line_records(cache)` |  | Converts an ECO cache dictionary into a sorted list of line records. |
| 130-136 | `write_page(records, out_path)` |  | Writes ECO line records to an HTML file for the explorer. |
| 686-698 | `main()` |  | Generates the ECO Opening Explorer HTML page from cached data. |

## chess-rag/ingest.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 87-93 | `use_bucket(bucket_dir)` |  | Sets global storage paths to point to a specific bucket directory. |
| 96-105 | `copy_scripts(bucket_dir)` |  | Copies pipeline scripts into the bucket directory to keep them synced. |
| 118-122 | `load_state()` |  | Loads the processing state from a JSON file if it exists. |
| 125-128 | `save_state(state)` |  | Saves the processing state to a JSON file in the data directory. |
| 135-137 | `extract_header(pgn, key)` |  | Extracts a specific header value from a PGN string. |
| 140-141 | `extract_game_url(pgn)` |  | Extracts a game URL from PGN Link or Site headers. |
| 144-146 | `extract_game_id_from_url(url)` |  | Extracts a Chess.com game ID from a game URL. |
| 149-158 | `inject_headers(pgn, extra)` |  | Inserts extra header lines into a PGN after existing headers. |
| 165-219 | `fetch_chesscom_games(username, max_games, since_timestamp, months)` |  | Fetches recent game dictionaries from Chess.com for a user. |
| 226-264 | `build_annotated_pgn(game, my_username)` |  | Converts a Chess.com game dict to PGN with metadata headers. |
| 271-274 | `save_raw_pgn(game_id, pgn)` |  | Saves a raw PGN string to a file in the chesscom directory. |
| 277-280 | `load_existing_game_ids()` |  | Loads existing Chess.com game IDs from the raw PGN directory. |
| 283-294 | `_pgn_timestamp(path)` |  | Extracts a sortable timestamp from a PGN's UTC date and time. |
| 297-320 | `rebuild_games_pgn()` |  | Rebuilds the main games.pgn file from raw source PGNs. |
| 327-334 | `find_stockfish()` |  | Locates a Stockfish binary in common system paths. |
| 337-342 | `_fmt_eval(cp_white)` |  | Formats a centipawn score as a PGN evaluation string. |
| 345-408 | `annotate_pgn(engine, pgn_text, depth)` |  | Annotates a PGN with engine analysis, blunder glyphs, and evaluations. |
| 359-361 | `evaluate(board)` | annotate_pgn | Evaluates a chess board position using the engine at a given depth. |
| 411-441 | `_annotate_worker(paths, depth, sf_path, sf_threads, counter, cou...)` |  | Worker function to annotate PGN files using a Stockfish engine. |
| 444-495 | `annotate_games(paths, depth, parallel, sf_threads)` |  | Annotates PGN files with engine analysis, handling parallel processing. |
| 502-626 | `main()` |  | Parses arguments and runs the Chess.com game ingestion pipeline. |

## chess-rag/lichess_ingest.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 53-59 | `_repo_root()` |  | Resolves the repository root path for accessing shared resources. |
| 65-70 | `load_eco_lookup()` |  | Loads the ECO opening lookup cache from a JSON file. |
| 73-94 | `derive_eco_from_moves(pgn_text, eco_lookup)` |  | Derives the ECO code for a PGN by replaying moves. |
| 101-102 | `raw_lichess_dir()` |  | Returns the path to the raw Lichess PGN directory. |
| 109-114 | `_headers(username)` |  | Constructs HTTP headers for Lichess API requests with optional auth. |
| 117-132 | `fetch_lichess_games_pgn(username, max_games, since_ms)` |  | Fetches concatenated PGN text for a user's Lichess games. |
| 135-137 | `split_pgns(blob)` |  | Splits a concatenated PGN blob into individual game strings. |
| 144-150 | `extract_lichess_game_id(pgn)` |  | Extracts a Lichess game ID from PGN headers. |
| 153-161 | `utc_ms(pgn)` |  | Extracts a UTC timestamp in milliseconds from PGN headers. |
| 164-197 | `build_annotated_pgn(pgn, my_username, eco_lookup)` |  | Adds metadata headers to a Lichess PGN, including derived ECO. |
| 204-208 | `save_raw_pgn(game_id, pgn)` |  | Saves a raw PGN string to a file in the Lichess directory. |
| 211-215 | `load_existing_game_ids()` |  | Loads existing Lichess game IDs from the raw PGN directory. |
| 222-338 | `main()` |  | Parses arguments and runs the Lichess game ingestion pipeline. |

## chess-rag/lichess_report.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 77-90 | `resolve_bucket(key)` |  | Resolves the bucket folder path for the current run. |
| 96-107 | `load_knowledge()` |  | Loads chess knowledge text from a file, searching parent directories. |
| 110-112 | `pgn_header(pgn, key)` |  | Extracts a specific header value from a PGN string. |
| 115-120 | `find_pgn_path(game_id)` |  | Finds the file path for a PGN given its game ID. |
| 123-128 | `load_pgn(game_id)` |  | Loads PGN text for a game ID from the raw directories. |
| 131-145 | `game_summary(pgn, game_id)` |  | Extracts key metadata from a PGN string into a dictionary. |
| 148-152 | `pgn_moves_only(pgn)` |  | Strips PGN headers, returning only the move text. |
| 159-161 | `_position_key(board)` |  | Creates a position key from a board's FEN, stripping counters. |
| 164-207 | `tree_stats_along_path(moves)` |  | Calculates historical statistics for positions along a move sequence. |
| 210-220 | `format_tree_stats(stats)` |  | Formats tree statistics into a readable string for prompts. |
| 227-244 | `game_ids_for_position(moves)` |  | Finds game IDs that passed through a specific position. |
| 260-293 | `build_single_game_prompt(game, tree_stats, knowledge)` |  | Builds a prompt for analyzing a single game with stats. |
| 296-327 | `build_comparison_prompt(games, knowledge)` |  | Builds a prompt for comparing multiple games by result. |
| 301-307 | `game_block(g)` | build_comparison_prompt | Formats a game summary block for a comparison prompt. |
| 334-343 | `call_openai(client, prompt, model)` |  | Calls the OpenAI API to generate a chat completion. |
| 374-380 | `_non_pawn_material(board)` |  | Calculates total non-pawn material for both sides on a board. |
| 383-385 | `_side_material(board, white)` |  | Calculates non-pawn material for a specific side on a board. |
| 388-396 | `_parse_eval_white_persp(comment)` |  | Parses a centipawn evaluation from a comment string. |
| 399-404 | `_parse_clock_seconds(comment)` |  | Parses clock time in seconds from a comment string. |
| 407-416 | `_parse_time_control(tc)` |  | Parses a time control string into base and increment seconds. |
| 419-556 | `analyze_game_for_stats(game_id, pgn_text, eco_lookup, blunder_cp)` |  | Analyzes a game for phase stats, time management, and blunders. |
| 538-539 | `_avg(lst)` | analyze_game_for_stats | Calculates the average of a list of floats, or empty string. |
| 559-564 | `_load_eco_lookup()` |  | Loads the ECO lookup data from the tree_viz module. |
| 567-583 | `write_stats_csvs(out_dir, game_rows, blunder_rows_all)` |  | Writes game and blunder statistics to CSV files. |
| 586-613 | `run_stats_export(bucket, blunder_cp)` |  | Computes and exports phase, time, and blunder stats to CSVs. |
| 620-779 | `main()` |  | Parses arguments and generates AI game reports or stats. |
| 1396-1454 | `generate_run_html(run_dir, games, stat_game_rows, stat_blunder_rows)` |  | Generates an HTML report with embedded PGNs and stats. |

## chess-rag/lichess_tree_engine.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 47-60 | `resolve_bucket(key)` |  | Resolves the bucket folder path for the current run. |
| 92-97 | `open_db(db_path)` |  | Opens a SQLite database connection and initializes the schema. |
| 100-109 | `_position_key(board)` |  | Creates a stable position key from a board's FEN. |
| 116-137 | `_game_id(game)` |  | Extracts a game ID from PGN headers for Chess.com or Lichess. |
| 144-204 | `build_tree(pgn_path, db_path)` |  | Parses PGN games and populates the position tree database. |
| 211-246 | `get_children(conn, pk)` |  | Retrieves move statistics and game counts for a position. |
| 249-292 | `get_path(conn, moves, start_fen)` |  | Walks a move sequence through the tree, returning node data. |
| 268-274 | `_node(ply, move_str)` | get_path | Creates a node dictionary with position key, FEN, and child count. |
| 299-311 | `_print_children(children, label)` |  | Prints move statistics and game IDs for a list of children. |
| 318-354 | `main()` |  | Parses arguments to build or query the chess position tree. |

## chess-rag/lichess_tree_viz.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 55-68 | `resolve_bucket(key)` |  | Resolves the bucket folder path for the current run. |
| 77-129 | `load_tree(db_path)` |  | Loads the position tree structure from a SQLite database. |
| 132-134 | `_pgn_header(pgn, key)` |  | Extracts a specific header value from a PGN string. |
| 137-154 | `_classify_tc(tc)` |  | Classifies a time control string into a chess category. |
| 166-168 | `_fen_to_key(fen)` |  | Creates a position key from a FEN by stripping move counters. |
| 171-204 | `load_eco_data()` |  | Loads and caches ECO opening data from GitHub or local file. |
| 207-232 | `_annotate_game_opening(pgn_text, eco_lookup)` |  | Replays game moves to find deepest matching ECO opening code and name. |
| 235-273 | `load_pgns(pgn_dirs, eco_lookup)` |  | Loads PGN files from directories, annotating openings and extracting metadata into a dictionary. |
| 1921-1951 | `generate(db_path, pgn_dir, out_path, title)` |  | Generates an interactive HTML tree viewer from database and PGN data. |
| 1954-1991 | `main()` |  | Parses arguments and orchestrates the tree viewer generation process. |

## chess-rag/report.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 73-86 | `resolve_bucket(key)` |  | Resolves the data bucket folder path from a key or current directory. |
| 92-103 | `load_knowledge()` |  | Loads chess knowledge text file, searching parent directories if not found locally. |
| 106-108 | `pgn_header(pgn, key)` |  | Extracts a specific header value from PGN text using regex. |
| 111-116 | `load_pgn(game_id)` |  | Loads a PGN file from the raw directory by game ID. |
| 119-133 | `game_summary(pgn, game_id)` |  | Extracts key metadata fields from PGN text into a dictionary. |
| 136-140 | `pgn_moves_only(pgn)` |  | Strips PGN headers and annotations, returning only the move text. |
| 147-149 | `_position_key(board)` |  | Generates a position key from a board FEN, excluding move counters. |
| 152-195 | `tree_stats_along_path(moves)` |  | Queries the database for historical move statistics along a given move sequence. |
| 198-208 | `format_tree_stats(stats)` |  | Formats tree statistics data into a human-readable string for display. |
| 215-232 | `game_ids_for_position(moves)` |  | Finds game IDs that passed through a specific position defined by moves. |
| 248-281 | `build_single_game_prompt(game, tree_stats, knowledge)` |  | Constructs a prompt for analyzing a single game with theory and stats. |
| 284-315 | `build_comparison_prompt(games, knowledge)` |  | Constructs a prompt for comparing multiple games based on results. |
| 289-295 | `game_block(g)` | build_comparison_prompt | Formats a single game's result and moves into a text block. |
| 322-331 | `call_openai(client, prompt, model)` |  | Calls the OpenAI API to generate a response from a prompt. |
| 362-368 | `_non_pawn_material(board)` |  | Calculates total non-pawn material value for both sides on the board. |
| 371-373 | `_side_material(board, white)` |  | Calculates non-pawn material value for a specific side on the board. |
| 376-384 | `_parse_eval_white_persp(comment)` |  | Parses evaluation scores from comments, handling mate scores and centipawns. |
| 387-392 | `_parse_clock_seconds(comment)` |  | Parses clock time from a comment string into total seconds. |
| 395-404 | `_parse_time_control(tc)` |  | Parses time control string into base seconds and increment seconds. |
| 407-544 | `analyze_game_for_stats(game_id, pgn_text, eco_lookup, blunder_cp)` |  | Analyzes a game for phase stats, time management, and blunders. |
| 526-527 | `_avg(lst)` | analyze_game_for_stats | Calculates the average of a list of floats, rounding to one decimal. |
| 547-552 | `_load_eco_lookup()` |  | Loads ECO opening lookup data by importing from the tree_viz module. |
| 555-571 | `write_stats_csvs(out_dir, game_rows, blunder_rows_all)` |  | Writes game and blunder statistics to CSV files in the output directory. |
| 574-600 | `run_stats_export(bucket, blunder_cp)` |  | Computes and exports phase, time, and blunder statistics for all games. |
| 607-765 | `main()` |  | Parses arguments and orchestrates the AI game report generation process. |
| 1382-1440 | `generate_run_html(run_dir, games, stat_game_rows, stat_blunder_rows)` |  | Generates an HTML report with embedded PGNs, reports, and stats tables. |

## chess-rag/tree_engine.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 40-53 | `resolve_bucket(key)` |  | Resolves the data bucket folder path from a key or current directory. |
| 85-90 | `open_db(db_path)` |  | Opens a SQLite database connection and initializes the schema. |
| 93-102 | `_position_key(board)` |  | Generates a stable position key from a board FEN, excluding counters. |
| 109-130 | `_game_id(game)` |  | Extracts a unique game ID from PGN headers for Chess.com or Lichess. |
| 137-197 | `build_tree(pgn_path, db_path)` |  | Parses PGN games and populates the position tree database with edges. |
| 204-239 | `get_children(conn, pk)` |  | Queries the database for all moves and stats from a specific position. |
| 242-285 | `get_path(conn, moves, start_fen)` |  | Walks a move sequence through the tree, returning node details per ply. |
| 261-267 | `_node(ply, move_str)` | get_path | Creates a node dictionary with position key, FEN, and child count. |
| 292-304 | `_print_children(children, label)` |  | Prints formatted tree children statistics including move counts and win rates. |
| 311-347 | `main()` |  | Parses arguments and orchestrates the tree building or querying process. |

## chess-rag/tree_viz.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 43-56 | `resolve_bucket(key)` |  | Resolves the data bucket folder path from a key or current directory. |
| 65-117 | `load_tree(db_path)` |  | Loads the position tree structure from the SQLite database into a dict. |
| 120-122 | `_pgn_header(pgn, key)` |  | Extracts a specific header value from PGN text using regex. |
| 125-142 | `_classify_tc(tc)` |  | Classifies a time control string into bullet, blitz, rapid, or classical. |
| 154-156 | `_fen_to_key(fen)` |  | Converts a full FEN string to a 4-field position key. |
| 159-192 | `load_eco_data()` |  | Loads and caches ECO opening data from GitHub or local file. |
| 195-220 | `_annotate_game_opening(pgn_text, eco_lookup)` |  | Replays game moves to find the deepest matching ECO opening code. |
| 223-254 | `load_pgns(pgn_dir, eco_lookup)` |  | Loads PGN files from a directory, annotating openings and metadata. |
| 1902-1932 | `generate(db_path, pgn_dir, out_path, title)` |  | Generates an interactive HTML tree viewer from database and PGN data. |
| 1935-1961 | `main()` |  | Parses arguments and orchestrates the tree viewer generation process. |

## chess_chat_openai.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 45-52 | `load_chess_knowledge()` |  | Loads chess knowledge text from a file in the script's directory. |
| 55-80 | `load_folder(path)` |  | Loads and concatenates text files from a folder for context. |
| 83-107 | `build_system_prompt(knowledge, game_context)` |  | Builds a system prompt for the chess coach with knowledge and context. |
| 110-195 | `main()` |  | Parses arguments and orchestrates the chess chat application. |

## chess_coach_cli.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 111-113 | `__post_init__(self)` | MoveError | Initializes the tags list to empty if not provided. |
| 120-136 | `get_opening_info(fen)` |  | Fetches opening name and ECO code from the Lichess Explorer API. |
| 139-166 | `get_opening_moves(fen)` |  | Fetches book moves and statistics from the Lichess Explorer API. |
| 169-183 | `get_daily_puzzle()` |  | Fetches the daily puzzle details from the Lichess API. |
| 186-200 | `get_theme_description(theme)` |  | Returns a human-readable description for a given puzzle theme. |
| 203-246 | `get_lichess_puzzles(tags)` |  | Fetches puzzle recommendations from Lichess based on detected mistake tags. |
| 253-266 | `find_stockfish()` |  | Locates the Stockfish engine binary on the system. |
| 272-276 | `__init__(self, depth, time_limit)` | StockfishEvaluator | Initializes the Stockfish evaluator with depth and time limits. |
| 278-285 | `start(self)` | StockfishEvaluator | Starts the Stockfish engine process using the found path. |
| 287-291 | `stop(self)` | StockfishEvaluator | Stops the running Stockfish engine process. |
| 293-313 | `evaluate(self, board)` | StockfishEvaluator | Evaluates a chess position, returning score and best move. |
| 315-316 | `__enter__(self)` | StockfishEvaluator | Enters the context manager, starting the engine. |
| 318-319 | `__exit__(self)` | StockfishEvaluator | Exits the context manager, stopping the engine. |
| 321-345 | `analyze_move(self, board, move_san)` | StockfishEvaluator | Analyzes a specific move, returning evaluation before and after. |
| 347-374 | `compare_moves(self, fen, moves)` | StockfishEvaluator | Compares multiple candidate moves from a position by evaluation score. |
| 377-395 | `analyze_position_with_stockfish(fen, candidate_moves)` |  | Analyzes a position and compares candidate moves using Stockfish. |
| 402-454 | `detect_error_tags(board, move, swing)` |  | Detects tactical error tags like hanging pieces or forks. |
| 457-464 | `clean_pgn(pgn)` |  | Removes annotations, comments, and clocks from PGN text. |
| 467-632 | `analyze_game(pgn_text)` |  | Analyzes a game PGN to find opening deviations and move errors. |
| 639-683 | `build_coaching_system_prompt(context_type, context_data)` |  | Builds a Socratic coaching system prompt for Claude. |
| 686-702 | `get_prompt_starters(item, item_type)` |  | Generates sentence starters for user input based on analysis item. |
| 709-715 | `print_header()` |  | Prints the application header with ASCII art. |
| 718-719 | `print_divider()` |  | Prints a horizontal divider line. |
| 722-813 | `save_report(deviations, errors, opening, pgn_text)` |  | Saves the analysis report to a dated text file. |
| 816-909 | `display_analysis_results(deviations, errors, opening)` |  | Displays analysis results including opening info and error summary. |
| 912-997 | `chat_about_item(client, model, item, item_type)` |  | Starts an interactive chat session about a specific analysis item. |
| 1000-1147 | `main()` |  | Parses arguments and orchestrates the chess coach CLI application. |

## chess_grab_five_games.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 21-66 | `fetch_games(username, num_games)` |  | Fetches recent games for a user from the Chess.com API. |
| 69-73 | `extract_header(pgn_text, header_name)` |  | Extracts a specific header value from PGN text. |
| 76-96 | `extract_opening_name(pgn_text)` |  | Extracts the opening name from PGN headers or ECO URL. |
| 99-130 | `get_result_for_player(pgn_text, username)` |  | Determines the result and opponent for a specific player in a game. |
| 133-164 | `add_opening_comment(pgn_text, username)` |  | Adds an opening comment to PGN and cleans it for display. |
| 167-234 | `main()` |  | Parses arguments and orchestrates the Chess.com game fetching process. |

## chesscom_analyzer.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 19-29 | `extract_game_id_from_url(url_or_id)` |  | Extracts game type and ID from a Chess.com URL. |
| 33-40 | `__init__(self, stockfish_path)` | ChesscomGameAnalyzer | Initializes the Chess.com game analyzer with a Stockfish path. |
| 42-159 | `fetch_game_pgn(self, game_url, username)` | ChesscomGameAnalyzer | Fetches PGN data for a Chess.com game from the archive. |
| 161-193 | `extract_pgn_moves_only(self, pgn_text)` | ChesscomGameAnalyzer | Extracts only the move text from PGN, removing headers and clocks. |
| 195-245 | `analyze_chesscom_game(self, game_url, username, output_file)` | ChesscomGameAnalyzer | Analyzes a Chess.com game by URL and generates a report. |
| 247-262 | `_extract_game_info(self, pgn_text)` | ChesscomGameAnalyzer | Extracts standard game metadata headers from PGN text. |
| 264-313 | `_clean_pgn_for_display(self, pgn_text)` | ChesscomGameAnalyzer | Cleans PGN text for display, keeping essential headers and compact moves. |
| 315-350 | `_wrap_moves(self, moves_text, max_length)` | ChesscomGameAnalyzer | Wraps PGN move text to a specified line length. |
| 352-401 | `_generate_enhanced_report(self, results, output_file)` | ChesscomGameAnalyzer | Generates an enhanced analysis report file for a single game. |
| 403-437 | `analyze_multiple_games(self, game_urls, username, output_dir)` | ChesscomGameAnalyzer | Analyzes multiple Chess.com games and saves individual reports. |
| 439-501 | `_generate_summary_report(self, results_list, output_dir)` | ChesscomGameAnalyzer | Generates a summary report for multiple analyzed games. |
| 504-565 | `main()` |  | Runs the interactive menu for the Chess.com game analyzer. |

## create_rag_from_text.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 28-32 | `create_folder_structure(output_dir)` |  | Creates the necessary folder structure for the RAG project. |
| 35-76 | `write_config_file(output_dir, table_name)` |  | Writes the rag_config.toml configuration file. |
| 79-83 | `write_init_file(output_dir)` |  | Writes the __init__.py file for the RAG package. |
| 86-109 | `write_constants_file(output_dir)` |  | Writes the constants.py file with configuration loading logic. |
| 112-312 | `write_retrieval_file(output_dir)` |  | Writes the retrieval.py file with LanceDB and embedding logic. |
| 315-326 | `write_requirements_file(output_dir)` |  | Writes the requirements.txt file with Python dependencies. |
| 329-708 | `parse_sections(text, book_name)` |  | Parses text into sections using various heuristics for books. |
| 711-734 | `chunk_text(text, max_chars, overlap)` |  | Splits text into overlapping chunks of a specified size. |
| 737-765 | `create_documents(sections, max_chars, overlap)` |  | Creates document records for LanceDB from parsed text sections. |
| 768-806 | `ingest_to_lancedb(documents, output_dir, table_name)` |  | Ingests documents into LanceDB, generating and storing embeddings. |
| 809-930 | `main()` |  | Parses arguments and orchestrates the RAG knowledge base creation. |

## fenBuilder.html

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 764-845 | `initializeBoard()` |  | Initializes the chessboard UI, waiting for dependencies to load. |
| 785-841 | `onDrop(source, target, piece, newPos, oldPos, orientation)` | initializeBoard | Handles piece drop events, validating moves and updating the board. |
| 861-877 | `fenToHtml(fenString)` |  | Renders a FEN string as an HTML table with Unicode pieces. |
| 880-885 | `hideChessBoard()` |  | Hides the chess board display and clears its content. |
| 888-943 | `showChessBoard()` |  | Displays the chess board using the current FEN input. |
| 949-959 | `redoFenInput()` |  | Repastes the current FEN to the input field for editing. |
| 968-991 | `appendToFen(character)` |  | Appends a character to the FEN input at the cursor position. |
| 994-1016 | `clearFen()` |  | Clears the FEN input field after user confirmation. |
| 1019-1043 | `backspaceFen()` |  | Removes character at cursor or deletes selection in FEN display |
| 1046-1149 | `correctFen(fen)` |  | Completes and validates FEN string with default missing components |
| 1152-1177 | `completeFen()` |  | Completes partial FEN with standard values or starting position |
| 1180-1200 | `copyFenToClipboard()` |  | Copies current FEN string to system clipboard |
| 1203-1248 | `parseFenToPosition(fenPiecePlacement)` |  | Parses FEN piece placement string into position object |
| 1251-1366 | `loadFenOnBoard()` |  | Loads FEN onto board, extracting from image notes if needed |
| 1369-1401 | `updateLichessUrl(fenString, perspective)` |  | Generates and displays Lichess analysis URLs for white and black |
| 1404-1429 | `copyLichessUrl(side)` |  | Copies Lichess analysis URL for specified side to clipboard |
| 1432-1443 | `updateUrlParameter(fenString)` |  | Updates browser URL parameter to reflect current FEN string |
| 1446-1476 | `copyShareableFenLink()` |  | Copies shareable link with FEN to clipboard |
| 1479-1488 | `showTooltip(message)` |  | Displays temporary tooltip message for two seconds |
| 1491-1507 | `switchInputMode(mode)` |  | Switches input mode between adding pieces and writing input |
| 1510-1519 | `switchFenPerspective(perspective)` |  | Switches FEN perspective between white and black orientation |
| 1522-1559 | `convertFlippedFen(fenString)` |  | Converts flipped FEN position to standard white perspective |
| 1562-1572 | `updateAddRemoveMode()` |  | Updates UI instructions and feedback for add or remove mode |
| 1575-1623 | `removeNearestPiece(pieceType)` |  | Finds and removes nearest matching piece of specified type |
| 1598-1604 | `centerDistance(square)` | removeNearestPiece | Calculates distance of square from board center |
| 1626-1646 | `handlePieceKeyInput(key)` |  | Handles keyboard input to add or remove chess pieces |
| 1661-1710 | `setupButtonHoverTracking()` |  | Adds hover tracking to buttons in FEN builder sections |
| 1713-1728 | `setupFenDisplayMouseTracking()` |  | Tracks mouse position and presence over FEN display input |
| 1731-1761 | `getCursorPositionFromMouse(input, mouseX)` |  | Calculates cursor position in input from mouse X coordinate |
| 1824-1909 | `updateTallyDisplay()` |  | Updates tally display showing piece counts per rank |
| 2142-2148 | `isFenPosition(line)` |  | Detects if a line contains valid FEN position pattern |
| 2192-2212 | `copyTextAreaToClipboard()` |  | Copies textarea content to system clipboard |
| 2215-2285 | `loadFenVariantOnBoard()` |  | Loads FEN variant from textarea onto chess board |
| 2300-2306 | `flipBoard()` |  | Flips chess board orientation and updates flipped state |
| 2309-2328 | `resetBoard()` |  | Resets board to starting position and clears histories |
| 2331-2358 | `setKingVsKing()` |  | Sets up king versus king position on board |
| 2361-2385 | `getNextAvailableSquareForColor(isWhite)` |  | Finds next available square for color with overflow logic |
| 2388-2402 | `getNextAvailableSquareInRank(rank)` |  | Finds next available square in specific rank for legacy use |
| 2405-2447 | `addPieceToRank(piece, originalRank)` |  | Adds or removes piece based on current add remove mode |
| 2450-2477 | `clearRank(rank)` |  | Clears all pieces from a specific rank on board |
| 2480-2500 | `deleteLastWhitePiece()` |  | Deletes last white piece added from board |
| 2503-2523 | `deleteLastBlackPiece()` |  | Deletes last black piece added from board |
| 2526-2545 | `checkUrlParameters()` |  | Checks URL parameters on page load for FEN |
| 2610-2614 | `updateMoveCounter()` |  | Updates move counter display with current and total moves |
| 2616-2664 | `parsePgnFromTextArea()` |  | Parses PGN from textarea for replay functionality |
| 2666-2690 | `goToMoveIndex(index)` |  | Navigates to specific move index in replay sequence |
| 2766-2817 | `readBoardPosition()` |  | Reads out current board position using text-to-speech |
| 2820-2844 | `getBestVoice()` |  | Selects best available voice for speech synthesis |
| 2847-2897 | `speakText(text)` |  | Speaks text using Web Speech API with configuration |
| 2854-2886 | `doSpeak()` | speakText | Executes speech synthesis with configured voice and settings |
| 2871-2873 | `utterance.onstart()` | doSpeak | Logs when speech synthesis starts |
| 2875-2878 | `utterance.onend()` | doSpeak | Logs and shows tooltip when speech synthesis ends |
| 2880-2883 | `utterance.onerror(event)` | doSpeak | Handles and logs speech synthesis errors |
| 2949-2956 | `updateImageDisplay()` |  | Updates displayed image preview, title, and counter |
| 2959-2972 | `navigateImage(direction)` |  | Navigates between loaded images with wrap-around logic |
| 2975-2984 | `toggleImageSize()` |  | Toggles image preview size between small and large |
| 2987-2993 | `closeImagePreview()` |  | Closes image preview and resets loaded images |
| 3017-3017 | `button.onclick()` |  | Inserts character into image notes textarea on button click |
| 3024-3041 | `insertFenChar(char)` |  | Inserts character or backspaces in image notes textarea |

## fetch_and_analyze.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 40-89 | `fetch_games_from_chesscom(username, num_games)` |  | Fetches last N games from Chess.com API |
| 92-96 | `extract_header(pgn_text, header_name)` |  | Extracts header value from PGN text using regex |
| 99-123 | `get_game_summary(pgn_text, username)` |  | Generates one-line summary of game from PGN |
| 130-152 | `find_stockfish()` |  | Locates Stockfish executable in common system paths |
| 155-166 | `parse_move_location(move_str)` |  | Parses move location string into number and side |
| 169-190 | `get_position_at_move(game, move_number, is_black_move)` |  | Gets board position before specified move in game |
| 193-225 | `analyze_position(board, engine, num_lines, depth)` |  | Analyzes position with Stockfish and returns top moves |
| 228-251 | `format_variation_line(board, pv, move_number, is_black_move)` |  | Formats variation line as PGN string |
| 254-261 | `clean_pgn_for_parsing(pgn_text)` |  | Cleans PGN text for python-chess parsing |
| 264-297 | `clean_pgn_for_output(pgn_text)` |  | Cleans PGN for output by removing clock annotations |
| 300-328 | `classify_move(eval_before_cp, eval_after_cp, move_number, is_...)` |  | Classifies move as blunder or mistake based on eval |
| 331-351 | `add_variation_at_move(game, board, target_node, alt_moves, move_numbe...)` |  | Adds Stockfish variations to game tree at move |
| 354-361 | `count_moves(game)` |  | Counts total moves in main line of game |
| 364-433 | `auto_analyze_game(game, engine, depth)` |  | Automatically analyzes all moves and returns blunders |
| 440-670 | `main()` |  | Main function to fetch games and add variations |

## generate_preloaded_chess.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 21-28 | `process_file(file_path)` |  | Reads file content and returns it as string |
| 30-89 | `generate_preloaded_reports(input_dir, output_dir)` |  | Generates JSON files from preloaded report files |
| 91-100 | `main()` |  | Main function to generate preloaded chess reports |

## index.html

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 2038-2044 | `syncSoundButtons()` |  | Synchronizes sound toggle button states and appearance |
| 2045-2050 | `window.toggleChessSound()` |  | Toggles chess sound enabled state and persists it |
| 2059-2063 | `window.applyBoardGlow(shadow)` |  | Applies board glow shadow effect to board element |
| 2064-2068 | `window.applyBoardBorder(color)` |  | Applies board border color effect to board element |
| 2069-2082 | `syncBorderButtons()` |  | Synchronizes border toggle button states and visibility |
| 2083-2089 | `window.toggleBoardBorder()` |  | Toggles board border enabled state and persists it |
| 2093-2101 | `playMoveSound(san)` |  | Plays appropriate sound effect based on move type |
| 2103-2117 | `playMove()` |  | Plays move sound using Web Audio API |
| 2119-2133 | `playCapture()` |  | Plays capture sound using Web Audio API |
| 2135-2153 | `playCheck()` |  | Plays check sound using Web Audio API |
| 2155-2171 | `playCastle()` |  | Plays castle sound using Web Audio API |
| 2184-2271 | `parseCoachMoveNotes(markdown)` |  | Parses coach move notes from markdown text |
| 2206-2210 | `flush()` | parseCoachMoveNotes | Flushes current buffer to map for coach notes |
| 2239-2243 | `flush2()` | parseCoachMoveNotes | Flushes secondary buffer to map for coach notes |
| 2273-2279 | `getCoachMoveNotes()` |  | Gets cached coach move notes from raw content |
| 2281-2292 | `getCurrentMoveKey()` |  | Gets current move key for coach note lookup |
| 2294-2312 | `findCoachNoteForCurrentMove()` |  | Finds coach note for current move or PGN comment |
| 2299-2304 | `ownNote()` | findCoachNoteForCurrentMove | Extracts PGN comment as coach note for current move |
| 2314-2330 | `formatTextForView(text)` |  | Formats text for display with HTML styling |
| 2332-2348 | `openTextViewModal(contentOverride, titleOverride)` |  | Opens text view modal with content and title |
| 2351-2379 | `updateCoachNoteButton()` |  | Updates coach note button state based on current move |
| 2383-2391 | `coachNoteSquare()` |  | Gets destination square for coach note badge |
| 2396-2437 | `drawCoachNoteBadge(show)` |  | Draws coach note badge on board square |
| 2442-2480 | `renderCoachNoteBubble(entry)` |  | Renders coach note bubble on board |
| 2445-2445 | `drop()` | renderCoachNoteBubble | Removes coach note bubble from DOM |
| 2458-2458 | `bub.onclick()` | renderCoachNoteBubble | Hides coach note bubble on click |
| 2459-2459 | `bub.oncontextmenu(e)` | renderCoachNoteBubble | Opens full coach note on right-click |
| 2478-2478 | `close.onclick(e)` | renderCoachNoteBubble | Hides coach note bubble on close button click |
| 2490-2512 | `openMoveCommentModal(node, prefill, note)` |  | Opens move comment modal for editing |
| 2515-2518 | `closeMoveCommentModal()` |  | Closes move comment modal and clears target |
| 2521-2545 | `saveMoveComment()` |  | Saves move comment to node and updates display |
| 2557-2559 | `commentCliLabel(node)` |  | Generates CLI label for move comment |
| 2561-2569 | `openCommentCliModal()` |  | Opens comment CLI modal for batch editing |
| 2572-2574 | `closeCommentCliModal()` |  | Closes comment CLI modal |
| 2577-2652 | `runCommentCli()` |  | Executes comment CLI commands to update moves |
| 2582-2589 | `findMainline(num, black)` | runCommentCli | Finds mainline node by move number and side |
| 2590-2595 | `clean(t)` | runCommentCli | Cleans comment text by removing quotes and braces |
| 2664-2668 | `hideCoachNoteBubble()` |  | Hides coach note bubble for current move |
| 2672-2679 | `coachBubblesOn()` |  | Checks if coach bubbles are enabled |
| 2681-2689 | `toggleCoachBubbles()` |  | Toggles coach bubbles visibility and persists state |
| 2695-2706 | `openCoachNoteForCurrentMove()` |  | Opens coach note modal for current move |
| 2709-2711 | `openChessCoachChatModal()` |  | Opens chess coach chat modal |
| 2714-2716 | `closeChessCoachChatModal()` |  | Closes chess coach chat modal |
| 2719-2726 | `copyTextViewFormatted()` |  | Copies formatted text view to clipboard |
| 2728-2736 | `copyTextViewOneLine()` |  | Copies one-line text view to clipboard |
| 2743-2743 | `window._sfEngine()` |  | Returns Stockfish engine instance |
| 2744-2744 | `window._sfReady()` |  | Returns Stockfish readiness status |
| 2755-2780 | `initStockfish()` |  | Initializes Stockfish Web Worker for analysis |
| 2763-2771 | `stockfish.onerror(e)` | initStockfish | Handles Stockfish errors and reinitializes after crash |
| 2782-2830 | `handleStockfishMessage(e)` |  | Handles Stockfish messages and updates UI status |
| 2836-2891 | `analyzePosition(fen, targetDepth = 10)` |  | Analyzes single position with Stockfish and returns eval |
| 2848-2876 | `handler(e)` | analyzePosition | Handles Stockfish info messages to extract depth and score |
| 2903-2923 | `createAnalysisWorker()` |  | Creates and initializes a Stockfish worker with NNUE enabled. |
| 2907-2917 | `initHandler(e)` | createAnalysisWorker | Handles worker initialization messages to enable NNUE and resolve promise. |
| 2919-2919 | `w.onerror()` | createAnalysisWorker | Rejects the worker promise if initialization fails before completion. |
| 2925-2932 | `getAnalysisPool()` |  | Creates and caches a pool of parallel Stockfish analysis workers. |
| 2937-2980 | `analyzePositionOn(worker, fen, targetDepth)` |  | Analyzes a position on a worker, capturing evaluation and principal variation. |
| 2941-2947 | `finish()` | analyzePositionOn | Finalizes analysis by resolving the promise with evaluation and move data. |
| 2949-2968 | `handler(e)` | analyzePositionOn | Parses engine output to extract depth, score, and principal variation moves. |
| 2984-3001 | `uciPvToSan(fen, pvUci, maxMoves = 5)` |  | Converts a UCI principal variation to Standard Algebraic Notation. |
| 3007-3010 | `getOpeningName(fen)` |  | Returns null, disabling Lichess opening name lookup to avoid errors. |
| 3012-3045 | `getOpeningMoves(fen)` |  | Returns null, disabling Lichess opening move lookup to avoid errors. |
| 3051-3086 | `lichessCloudEval(fen)` |  | Fetches cloud evaluation for a position from the Lichess API. |
| 3100-3119 | `sanitizePgnForEngine(pgn)` |  | Strips comments, variations, and result tokens from PGN for engine input. |
| 3121-3698 | `analyzeGame()` |  | Analyzes a PGN game, extracting best moves and saving original data. |
| 3700-3712 | `analyzeLoadedGame()` |  | Analyzes the currently loaded game on the board or move tree. |
| 3714-3767 | `analyzeFen()` |  | Analyzes a FEN position using local engine or Lichess cloud eval. |
| 3772-3822 | `moveTreeToPgn(rootNode)` |  | Serializes a move tree into PGN format with variations and comments. |
| 3775-3790 | `writeMoveHead(node, needsMoveNumber)` | moveTreeToPgn | Writes move number, notation, and comment for a single move node. |
| 3792-3796 | `serializeNode(node, needsMoveNumber)` | moveTreeToPgn | Serializes a move node and its children into PGN text. |
| 3798-3814 | `serializeChildren(node)` | moveTreeToPgn | Serializes mainline and variation children of a move node into PGN. |
| 3827-3833 | `_fmtEvalTag(cpWhite)` |  | Formats a centipawn score as a PGN evaluation tag or mate score. |
| 3839-3888 | `moveTreeToPgnWithEvals(rootNode)` |  | Serializes a move tree to PGN, appending evaluation tags to comments. |
| 3843-3860 | `writeMoveHead(node, needsMoveNumber)` | moveTreeToPgnWithEvals | Writes move details and appends evaluation tags from the position map. |
| 3862-3866 | `serializeNode(node, needsMoveNumber)` | moveTreeToPgnWithEvals | Serializes a move node and its children for PGN with evals. |
| 3868-3881 | `serializeChildren(node)` | moveTreeToPgnWithEvals | Serializes mainline and variation children for PGN with evals. |
| 3892-3899 | `_parseEvalTag(raw)` |  | Parses a PGN evaluation tag back into White-POV centipawns. |
| 3909-3937 | `extractRawPgnEvalsInOrder(pgnString)` |  | Extracts evaluation tags from raw PGN text in move order. |
| 3943-3953 | `applyRawPgnEvalsToMoveTree(pgnString)` |  | Applies extracted PGN evaluations to the move tree node registry. |
| 3955-3985 | `copyPgnToClipboard()` |  | Copies the current PGN from the move tree or input to clipboard. |
| 3989-3997 | `playVsAiFromHere()` |  | Opens the Play vs AI page starting from the current position. |
| 3999-4007 | `triggerPgnFileDownload(pgnText)` |  | Triggers a browser download of PGN text as a file. |
| 4009-4024 | `downloadPgn()` |  | Downloads the current PGN with evaluation tags to a file. |
| 4032-4090 | `updateReportWithPgn(options)` |  | Updates the analysis report with the current PGN text. |
| 4096-4224 | `generateAnnotatedPgn(pgn, mistakes, openingInfo = null)` |  | Generates an annotated PGN with NAG codes for mistakes and blunders. |
| 4226-4407 | `displayResults(mistakes, openingInfo, openingDeviations, evalLog)` |  | Displays analysis results, mistakes, and opening information in the report. |
| 4409-4451 | `getPuzzleRecommendations(mistakes)` |  | Generates puzzle recommendations based on the count of mistakes and blunders. |
| 4454-4461 | `cleanPgn(pgn)` |  | Cleans PGN text by removing comments, variations, and evaluation tags. |
| 4464-4495 | `generateReportFilename()` |  | Generates a report filename using date and player names. |
| 4498-4504 | `updateReportFilenameDisplay()` |  | Updates the report filename display element with the generated filename. |
| 4506-4520 | `clearResults()` |  | Clears analysis results, stats, and opening information from the UI. |
| 4525-4575 | `applyPgnStringToBoard(pgnString)` |  | Loads a PGN string to the board and updates the report. |
| 4585-4588 | `plToggle()` |  | Toggles the visibility of the PGN library sidebar. |
| 4590-4593 | `plHeader(pgn, tag)` |  | Extracts a specific tag value from PGN header text. |
| 4597-4608 | `plSplitPgn(text)` |  | Splits PGN text into individual games based on tag lines. |
| 4611-4613 | `plLooksLikePgn(chunk)` |  | Checks if a text chunk looks like a chess PGN. |
| 4615-4620 | `plMakeGame(pgn, folder, fileName, n, total)` |  | Creates a game object from PGN text, folder, and filename. |
| 4622-4625 | `plMeta(g)` |  | Generates a metadata string from PGN tags for display. |
| 4627-4634 | `plSetGames(games, label)` |  | Sets the PGN library games and updates the sidebar status. |
| 4636-4662 | `plLoadJsonFile(input)` |  | Loads PGN games from JSON files into the library. |
| 4664-4678 | `plLoadFolder(input)` |  | Loads PGN games from a folder of PGN or TXT files. |
| 4680-4688 | `plExportJson()` |  | Exports the PGN library to a JSON file for download. |
| 4690-4697 | `plVisible()` |  | Filters PGN library games based on the search query. |
| 4699-4730 | `plRender()` |  | Renders the PGN library list with folder headers and game rows. |
| 4725-4725 | `row.onclick()` | plRender | Opens a PGN game in the library when its row is clicked. |
| 4726-4726 | `row.onmouseenter()` | plRender | Highlights a PGN library row on mouse hover. |
| 4727-4727 | `row.onmouseleave()` | plRender | Removes highlight from a PGN library row on mouse leave. |
| 4732-4745 | `plOpen(i, fromClick)` |  | Opens a PGN game from the library and loads it to the board. |
| 4747-4753 | `plStep(d)` |  | Navigates to the next or previous visible game in the library. |
| 4755-4776 | `loadPgnToBoard()` |  | Loads a PGN to the board from input or clipboard. |
| 4788-4815 | `loadAndAnalyze()` |  | Loads a PGN and triggers analysis with proper engine synchronization. |
| 4792-4792 | `say(m)` | loadAndAnalyze | Displays a message via toast or log depending on availability. |
| 4823-4823 | `lnStatus(msg)` |  | Updates the status text for the line saving feature. |
| 4824-4824 | `lnTable()` |  | Returns the currently selected table name for line saving. |
| 4828-4837 | `lnAccessCode(forcePrompt)` |  | Retrieves or prompts for the Supabase access code. |
| 4839-4851 | `lnLoadTables()` |  | Loads available table names from the API into the selector. |
| 4853-4867 | `lnLoadRows()` |  | Loads rows from the selected table into the row selector. |
| 4873-4891 | `lnBoardPgn(name)` |  | Generates a PGN for the board game with headers and FEN. |
| 4893-4917 | `lnSaveLine()` |  | Saves the current board game PGN to the selected Supabase table. |
| 4921-4924 | `lnLineLink(table, row)` |  | Generates a URL link to load a specific saved line. |
| 4926-4930 | `lnShowLink(table, row)` |  | Displays the link for the selected row in the UI. |
| 4933-4963 | `lnLoadRow(ref, table)` |  | Loads a saved row by ID or name onto the board. |
| 4965-4968 | `lnLoadSelectedRow()` |  | Loads the currently selected row from the dropdown onto the board. |
| 4970-4974 | `lnLoadRowByRef()` |  | Loads a row by ID or name entered in the input field. |
| 4981-4998 | `lnPost(url, payload)` |  | Posts data to the API with access code, retrying on 401. |
| 5002-5006 | `lnDedupeComment(c)` |  | Removes consecutive duplicate text from a comment string. |
| 5009-5011 | `lnCleanComment(c)` |  | Cleans a comment by removing engine tags and deduplicating text. |
| 5014-5021 | `lnCloneLimited(node, plies)` |  | Creates a limited copy of a node with cleaned comments. |
| 5026-5047 | `lnSerializeLine(kids)` |  | Serializes a list of moves and variations into PGN movetext. |
| 5028-5033 | `head(n, numberBlack)` | lnSerializeLine | Writes move number, notation, and comment for a move node. |
| 5034-5044 | `walk(list, numberBlack)` | lnSerializeLine | Recursively serializes mainline and variation moves into PGN text. |
| 5052-5061 | `lnPosKindFor(node)` |  | Determines the type of a move for saving based on annotations. |
| 5065-5071 | `lnPositionPgn(node)` |  | Generates a From Position PGN for a specific move node. |
| 5074-5078 | `lnPaneToggle(force)` |  | Toggles the side pane visibility and persists the state. |
| 5083-5083 | `lnPosStartFen(pgn)` |  | Extracts the FEN string from a PGN header. |
| 5084-5087 | `lnPosFirstMove(pgn)` |  | Extracts the first move notation from PGN movetext. |
| 5095-5098 | `lnCsvCell(v)` |  | Formats a value as a CSV cell, quoting if necessary. |
| 5100-5102 | `lnPosMoves(pgn)` |  | Extracts movetext from a PGN string, removing headers. |
| 5104-5106 | `lnPosFenText(r)` |  | Formats a PGN as a From Position snippet with FEN. |
| 5108-5113 | `lnPosNote(r)` |  | Generates a note string for a position row from PGN. |
| 5115-5117 | `lnPosRow(r)` |  | Formats a position row as a CSV string. |
| 5120-5129 | `lnFlashBtn(btn, label)` |  | Flashes a button with a success message and restores it. |
| 5132-5140 | `lnCopyText(text, btn, flashLabel, toastMsg)` |  | Copies text to clipboard with toast and button feedback. |
| 5144-5148 | `lnCurrentGameLink()` |  | Extracts the game link from the PGN header. |
| 5152-5159 | `lnMoveInfoRow()` |  | Generates a CSV row for the highlighted move's position. |
| 5162-5166 | `lnCopyMoveInfo(btn)` |  | Copies the move info row to the clipboard. |
| 5172-5189 | `varFromPosSnippet(node)` |  | Generates a From Position snippet for a variation. |
| 5191-5214 | `lnOpenVarSnippetModal()` |  | Opens the modal to copy a variation snippet. |
| 5219-5236 | `lnVarSnippetMode(paste)` |  | Toggles the variation snippet modal into paste mode. |
| 5241-5254 | `lnVarPasteIn(btn)` |  | Pastes clipboard content into the variation snippet modal. |
| 5256-5269 | `lnOpenVarPasteModal()` |  | Opens the modal for pasting a variation snippet. |
| 5271-5275 | `lnCopyVarResult(btn)` |  | Copies the variation snippet text to the clipboard. |
| 5277-5287 | `lnShowVarFlatten()` |  | Displays the flattened one-line version of the variation snippet. |
| 5289-5293 | `lnCopyVarOneLine(btn)` |  | Copies the flattened one-line variation snippet to the clipboard. |
| 5301-5306 | `lnVarSaveMsg(msg, ok)` |  | Updates the status message for the variation save modal. |
| 5311-5316 | `lnVarResetName()` |  | Resets the variation name input, keeping the prefix if present. |
| 5321-5338 | `lnVarLoadNames(force)` |  | Loads saved variation names from the API for the datalist. |
| 5345-5352 | `lnVarNamesBtnLabel()` |  | Updates the button label and panel state for variation names. |
| 5354-5359 | `lnVarNamesMsgRow(text)` |  | Creates a DOM element for a message row in the names panel. |
| 5361-5394 | `lnVarNamesRender(filter)` |  | Renders the list of saved variation names in the panel. |
| 5389-5389 | `row.onmouseenter()` | lnVarNamesRender | Highlights a variation name row on mouse hover. |
| 5390-5390 | `row.onmouseleave()` | lnVarNamesRender | Removes highlight from a variation name row on mouse leave. |
| 5391-5391 | `row.onclick()` | lnVarNamesRender | Selects a variation name when its row is clicked. |
| 5396-5407 | `lnVarNamesToggle()` |  | Toggles the visibility of the variation names panel. |
| 5409-5413 | `lnVarNamesClose()` |  | Closes the variation names panel and updates the button label. |
| 5416-5419 | `lnVarNamesFilter(v)` |  | Filters the variation names list based on the input value. |
| 5421-5428 | `lnVarPickName(n)` |  | Selects a variation name from the list and updates the input. |
| 5430-5460 | `lnSaveVarToSupabase(btn)` |  | Saves a named variation snippet to the Supabase database. |
| 5476-5476 | `lnGridMsg(msg)` |  | Updates the status text for the grid feature. |
| 5480-5482 | `lnGridMoves(pgn)` |  | Extracts movetext from a PGN, removing headers. |
| 5484-5487 | `lnGridSide(pgn)` |  | Determines the side to move from a PGN's FEN. |
| 5491-5507 | `lnGridFetch(table)` |  | Fetches rows from a table into the grid data structure. |
| 5509-5522 | `lnGridOpen(table)` |  | Opens the grid modal and loads rows for the selected table. |
| 5526-5539 | `lnGridLoadTableList()` |  | Loads available table names into the grid table selector. |
| 5541-5544 | `lnGridSortBy(key)` |  | Sorts the grid rows by the specified key and direction. |
| 5548-5559 | `lnGridView()` |  | Returns the filtered and sorted view of grid rows. |
| 5561-5593 | `lnGridRender()` |  | Renders the grid table with sorted headers and row data. |
| 5595-5601 | `lnGridLoadRow(id)` |  | Loads a specific grid row onto the board and closes the modal. |
| 5605-5621 | `lnGridNext(btn)` |  | Loads the next saved row onto the board without opening the grid. |
| 5623-5627 | `lnGridCopy(id, btn)` |  | Copies the PGN of a specific grid row to the clipboard. |
| 5631-5656 | `lnGridDelete(id)` |  | Deletes a specific row from the Supabase table after confirmation. |
| 5671-5682 | `lnCsvRecords(text)` |  | Splits CSV text into records, handling quoted newlines. |
| 5685-5696 | `lnXferSync()` |  | Updates the transfer count and flashes the counter on new rows. |
| 5698-5703 | `lnXferCopy(btn)` |  | Copies the transfer list text to the clipboard. |
| 5705-5711 | `lnXferClear()` |  | Clears the transfer list after user confirmation. |
| 5713-5713 | `lnXferMsg(msg)` |  | Updates the status text for the transfer feature. |
| 5716-5727 | `lnCsvCells(record)` |  | Parses a CSV record string into an array of cells handling quotes. |
| 5730-5732 | `lnFenLike(t)` |  | Detects if text is a FEN string or PGN with FEN header. |
| 5734-5749 | `lnXferLoadCategories()` |  | Loads puzzle categories from API and populates the transfer category dropdown. |
| 5751-5755 | `lnXferCategoryChanged()` |  | Toggles new category input visibility and saves selected category to localStorage. |
| 5757-5761 | `lnXferCategoryName()` |  | Returns the selected category name, sanitizing new input if necessary. |
| 5764-5812 | `lnXferSend()` |  | Sends parsed CSV rows to the puzzles API under the selected category. |
| 5814-5821 | `lnXferToggle(force)` |  | Toggles visibility of the transfer panel body and persists state. |
| 5833-5869 | `lnConfirmModal(title, detail, confirmText)` |  | Displays a custom confirmation modal overlay and resolves a promise on user action. |
| 5854-5854 | `done(v)` | lnConfirmModal | Resolves the confirmation modal promise and cleans up event listeners. |
| 5855-5858 | `onKey(e)` | lnConfirmModal | Handles keyboard events in the modal, closing on Escape and stopping propagation. |
| 5860-5860 | `cancel.onclick()` | lnConfirmModal | Resolves the confirmation modal promise with false when cancel is clicked. |
| 5861-5861 | `ok.onclick()` | lnConfirmModal | Resolves the confirmation modal promise with true when OK is clicked. |
| 5862-5862 | `overlay.onclick(e)` | lnConfirmModal | Resolves the confirmation modal promise with false when clicking outside the card. |
| 5874-5891 | `lnLoadLineFromUrlParam()` |  | Loads a specific puzzle line onto the board from URL parameters. |
| 5898-5900 | `pzEsc(t)` |  | Escapes HTML special characters in a string for safe DOM insertion. |
| 5907-5923 | `pzRenderPgn()` |  | Renders the current move path as PGN text in a textarea. |
| 5925-5928 | `pzIsAncestorOrSelf(anc, node)` |  | Checks if a node is an ancestor or the same as another node. |
| 5931-5938 | `window.pzRecordDrop(nodeBefore)` |  | Updates the PGN base node after a move and re-renders the PGN. |
| 5950-5954 | `aiIsLocalServer()` |  | Detects if the current hostname is a local development server. |
| 5961-5985 | `aiPunishLines(fens)` |  | Fetches engine best replies for positions missing stored analysis data. |
| 5987-6076 | `aiMoveFacts(n, punish)` |  | Generates factual move descriptions including material balance and evaluation. |
| 5991-5991 | `label(m)` | aiMoveFacts | Formats a move node into a standard move number and SAN string. |
| 5993-5993 | `side(c)` | aiMoveFacts | Maps a color code to the full name White or Black. |
| 5996-5999 | `balance(fen)` | aiMoveFacts | Calculates material balance from a FEN string relative to the mover. |
| 6000-6000 | `material(d)` | aiMoveFacts | Formats a material difference value into a human-readable string. |
| 6002-6013 | `winningCaptures(fen)` | aiMoveFacts | Identifies winning captures in a position based on material gain. |
| 6014-6018 | `line(start, plies)` | aiMoveFacts | Extracts a sequence of moves from a node for a given number of plies. |
| 6032-6032 | `mine(cp)` | aiMoveFacts | Formats an evaluation score into a mate or centipawn string. |
| 6078-6186 | `aiCommentKeyMoves(btnArg, opts)` |  | Generates AI comments for key moves with variations in the game tree. |
| 6085-6085 | `mvLabel(n)` | aiCommentKeyMoves | Formats a move node into a standard move number and SAN string. |
| 6191-6223 | `graftAiComments(text)` |  | Parses AI comment text and grafts comments onto matching move tree nodes. |
| 6232-6290 | `extractChessisBestMove(pgn, moveNumber, isBlack)` |  | Extracts the best move annotation for a specific move from PGN. |
| 6292-6343 | `extractAllChessisBestMoves(pgn)` |  | Extracts all best move annotations from a PGN string. |
| 6345-6354 | `parseVariationMoveInput(input)` |  | Parses move number and color input to calculate the ply index. |
| 6356-6368 | `getPositionsFromPgn(pgn)` |  | Extracts FEN positions from PGN text using available parsing functions. |
| 6370-6395 | `formatVariationWithMoveNumbers(pv, startMoveNumber, startsWithBlack)` |  | Formats a move list with proper move numbers for display. |
| 6399-6403 | `setVariationDepth(v)` |  | Synchronizes the variation depth value across all UI depth pickers. |
| 6405-6610 | `analyzeForVariation()` |  | Analyzes a variation from the current move and displays the result. |
| 6619-6877 | `addMovesAsVariation(input, statusEl, resultEl)` |  | Adds pasted moves as a variation, anchoring to the correct tree node. |
| 6674-6674 | `normFen(f)` | addMovesAsVariation | Normalizes a FEN string to include only piece placement and side to move. |
| 6714-6722 | `isParentCandidate(node)` | addMovesAsVariation | Determines if a node matches the required parent for a variation. |
| 6879-6924 | `insertPastedVariation()` |  | Inserts a pasted variation into the move tree via the analyze flow. |
| 6926-6959 | `pasteIntoReport(mode)` |  | Pastes text into the analysis report, either appending or replacing content. |
| 6961-7050 | `insertPastedComment()` |  | Inserts a pasted comment onto the move tree at the specified move. |
| 7052-7143 | `analyzePositionForVariation(fen, depth)` |  | Analyzes a position using Stockfish and resolves with the best move and PV. |
| 7063-7118 | `handler(e)` | analyzePositionForVariation | Parses Stockfish info messages to extract the principal variation and score. |
| 7129-7137 | `stockfish.onmessage(e)` | analyzePositionForVariation | Wraps Stockfish message handling to detect the bestmove line and resolve. |
| 7152-7154 | `playoutMoveLabel(n)` |  | Formats a move node into a display label or start of game text. |
| 7158-7185 | `playOutToEnd()` |  | Starts or stops the engine play-out to the end of the game. |
| 7187-7195 | `playoutModalChoose(usePrevious)` |  | Handles play-out modal choices, selecting the anchor node and running the analysis. |
| 7197-7272 | `runPlayOut(anchor)` |  | Executes the engine play-out, replacing variations with the best line. |
| 7252-7252 | `dropNode(n)` | runPlayOut | Recursively deletes a node and its children from the move registry. |
| 7280-7284 | `lichessAnchorPath(node)` |  | Builds a path of SAN moves from the root to a node. |
| 7286-7293 | `resolveLichessAnchor(path)` |  | Resolves a move tree node from a path of SAN moves. |
| 7300-7383 | `applyLichessPlayout(text, path)` |  | Applies a Lichess play-out line as a variation in the move tree. |
| 7313-7322 | `tryValidate(fen)` | applyLichessPlayout | Validates a sequence of moves against a FEN position. |
| 7355-7355 | `dropNode(n)` | applyLichessPlayout | Recursively deletes a node and its children from the move registry. |
| 7388-7429 | `commitLineVariation(anchor, startFen, sans, source, detail)` |  | Commits a sequence of moves as a new variation under an anchor node. |
| 7434-7434 | `addVar2Key(f)` |  | Creates a FEN key for matching based on piece placement and side to move. |
| 7435-7435 | `addVar2Label(n)` |  | Formats a move node into a display label or start of game text. |
| 7437-7443 | `addVar2Parse(text)` |  | Parses pasted text to extract a FEN and move tokens. |
| 7446-7456 | `addVar2Find(fen)` |  | Finds move tree nodes matching a FEN key, prioritizing the main line. |
| 7458-7464 | `openAddVar2()` |  | Opens the add variation modal and focuses the input field. |
| 7465-7465 | `closeAddVar2()` |  | Hides the add variation modal. |
| 7467-7532 | `updateAddVar2(keepPick)` |  | Updates the add variation UI status based on parsed input. |
| 7471-7475 | `setState(msg, color, ok)` | updateAddVar2 | Updates the add variation status text, color, and button state. |
| 7534-7546 | `commitAddVar2()` |  | Commits a parsed variation to the tree, replacing existing variations at the anchor. |
| 7539-7539 | `dropNode(n)` | commitAddVar2 | Recursively deletes a node and its children from the move registry. |
| 7552-7740 | `addVariationToPgn()` |  | Adds a variation to the PGN tree based on FEN matching. |
| 7564-7567 | `fenPositionKey(fen)` | addVariationToPgn | Creates a FEN key for matching, ignoring clock and en passant fields. |
| 7568-7578 | `findNodeByFen(node, targetFenKey)` | addVariationToPgn | Recursively finds a move tree node matching a target FEN key. |
| 7742-7828 | `fillMissingVariations()` |  | Fills missing variations for blundered moves in the move tree. |
| 7755-7766 | `collectTargets(node)` | fillMissingVariations | Collects move tree nodes with blunder annotations that lack variations. |
| 7830-7835 | `clearVariationResult()` |  | Clears the variation result display and resets the current variation state. |
| 7841-7863 | `pasteFromClipboard()` |  | Pastes text from the clipboard into the Lichess PGN input field. |
| 7865-7878 | `parseLichessPgnMoves(pgnText)` |  | Parses Lichess PGN text to extract move notation without headers. |
| 7880-8055 | `extendCurrentVariation()` |  | Extends the current variation with moves pasted from Lichess PGN. |
| 8029-8029 | `moveSpan.onclick()` | extendCurrentVariation | Navigates to the move node associated with the clicked move span. |
| 8057-8085 | `updatePgnWithNewMoves(pgn, currentNode, newMovesText)` |  | Updates PGN text by appending new moves to the current variation. |
| 8091-8100 | `setStatus(status, text)` |  | Updates the status indicator dot and text based on the current state. |
| 8102-8109 | `log(message, type = 'info')` |  | Appends a timestamped message to the application log element. |
| 8117-8120 | `validateUsername(username)` |  | Validates a username against a specific alphanumeric pattern. |
| 8122-8141 | `extractPgnMoves(pgnText)` |  | Extracts move notation from PGN text, removing headers and comments. |
| 8143-8169 | `extractOpeningFromPgn(pgnText)` |  | Extracts the opening name and ECO code from PGN headers. |
| 8171-8175 | `formatGameDate(timestamp)` |  | Formats a Unix timestamp into a short date string. |
| 8177-8188 | `showChesscomMessage(message, type)` |  | Displays a temporary message in the Chess.com import bar. |
| 8190-8193 | `clearChesscomMessages()` |  | Removes all existing Chess.com message elements from the DOM. |
| 8195-8205 | `openChesscomGameById()` |  | Opens a Chess.com game in a new tab by its ID. |
| 8207-8355 | `fetchChesscomGames()` |  | Fetches game history for a Chess.com user and populates the dropdown. |
| 8357-8483 | `fetchLichessGames()` |  | Fetches game history for a Lichess user and populates the dropdown. |
| 8485-8533 | `loadSelectedGame()` |  | Loads the selected game details and PGN into the analysis interface. |
| 8552-8571 | `showToast(message, durationMs)` |  | Displays a temporary toast notification at the bottom of the screen. |
| 8575-8577 | `ecoFenKey(fen)` |  | Creates a FEN key for matching, ignoring clock and en passant fields. |
| 8578-8584 | `loadEcoOpeningsLookup()` |  | Loads and caches the ECO openings lookup data from the server. |
| 8585-8611 | `showOpeningToast()` |  | Displays a toast showing the opening name for the current position. |
| 8624-8629 | `window.isVariantFenContent(text)` |  | Checks if text matches the Variant From Position FEN format. |
| 8635-8692 | `window.parsePgnToPositions(pgnString)` |  | Parses PGN text into an array of FEN positions. |
| 8731-8735 | `convertNagsToSymbols(pgnText)` |  | Converts NAG codes in PGN text to their symbolic equivalents. |
| 8741-8794 | `window.parsePgnToPositionsWithComments(pgnString)` |  | Parses PGN into FEN positions and extracts associated comments. |
| 8802-8835 | `tokenizePgn(moveText)` |  | Tokenizes PGN move text, preserving parentheses and comments as tokens. |
| 8841-8882 | `window.parsePgnWithVariations(pgnString)` |  | Parses PGN with variations into a move tree structure. |
| 8887-9068 | `parseTokensIntoTree(tokens, startIndex, chess, parentNode, depth, c...)` |  | Recursively parses PGN tokens into a move tree structure. |
| 9074-9080 | `getAnnotationColor(annotation)` |  | Returns a color code based on the move annotation type. |
| 9090-9147 | `mtMoveContextMenu(e)` |  | Handles right-click context menu events on move spans in the table. |
| 9109-9113 | `item(act, mark)` | mtMoveContextMenu | Creates an HTML string for a context menu item. |
| 9150-9180 | `renderMoveTable(rootNode)` |  | Renders the move table, wiring up context menu and toggle logic. |
| 9185-9232 | `renderMoveSequence(startNode, container, isMainLine)` |  | Renders a sequence of moves from a node into a container. |
| 9204-9204 | `moveSpan.onclick()` | renderMoveSequence | Navigates to the move node associated with the clicked move span. |
| 9237-9304 | `renderVariation(startNode, container)` |  | Renders a variation in parentheses within the move table. |
| 9273-9273 | `moveSpan.onclick()` | renderVariation | Navigates to the move node associated with the clicked move span. |
| 9309-9469 | `jumpToNode(nodeId)` |  | Navigates the board and UI to a specific move tree node. |
| 9476-9486 | `summarizeCoachNote(text)` |  | Summarizes a coach note into a concise one-line format. |
| 9488-9520 | `collectAllComments(rootNode)` |  | Collects all comments from the move tree into an array. |
| 9491-9516 | `traverse(node, isMainLine = true)` | collectAllComments | Recursively traverses the move tree to collect comments. |
| 9526-9611 | `window.getMoveContext()` |  | Gathers context for the current move for AI coaching. |
| 9619-9623 | `commentCardTheme(idx)` |  | Returns alternating background and edge colors for comment cards. |
| 9625-9635 | `updateAllCommentsDisplay()` |  | Updates the display of all comments and refreshes the coach note button. |
| 9637-9833 | `updateAllCommentsDisplayCore()` |  | Renders all collected comments into the comments container. |
| 9678-9678 | `plyOfNode(n, b)` | updateAllCommentsDisplayCore | Calculates the ply index from a move number and color. |
| 9724-9724 | `plyOf(n, isBlack)` | updateAllCommentsDisplayCore | Calculates the ply index from a move number and color. |
| 9792-9794 | `commentDiv.onclick()` | updateAllCommentsDisplayCore | Navigates to the move node associated with the clicked comment. |
| 9821-9823 | `inlineEntry.onclick()` | updateAllCommentsDisplayCore | Navigates to the move node associated with the clicked inline entry. |
| 9838-9923 | `jumpToRoot()` |  | Navigates the board and UI to the root node of the game. |
| 9928-9980 | `getCapturedPieces(fen)` |  | Calculates captured pieces and material advantage from a FEN string. |
| 9985-10009 | `updateMaterialDisplay(fen)` |  | Updates the material display elements above the board. |
| 10014-10112 | `updateBoard2MoveIndicator(index)` |  | Updates the board move indicator and position count display. |
| 10115-10129 | `board2SquareToCoords(sq)` |  | Converts a chess square name to pixel coordinates for the board. |
| 10131-10134 | `clearBoard2Arrows()` |  | Removes all arrow lines from the board SVG overlay. |
| 10136-10139 | `clearMoveHighlights()` |  | Removes move highlights and note badges from the board SVG overlay. |
| 10142-10160 | `highlightLastMove(fromSq, toSq)` |  | Highlights the from and to squares of the last move. |
| 10162-10178 | `highlightNodeMove(node)` |  | Highlights the last move of a node on the board. |
| 10182-10223 | `updateEvalBar(fen)` |  | Updates the evaluation bar based on the current position's evaluation. |
| 10228-10237 | `buildEvalPasteText()` |  | Builds paste-ready evaluation text from position map keyed by board and turn. |
| 10242-10255 | `extractEngineEvalSection(text)` |  | Extracts engine evaluation section from report text, returning body and section. |
| 10259-10271 | `extractCoachAnalysisSection(text)` |  | Extracts AI coach analysis markdown section from a saved report string. |
| 10273-10339 | `getEvalForLoadedPgn()` |  | Fetches engine evaluations for the loaded PGN and updates the position map. |
| 10280-10280 | `setBtns(text, disabled)` | getEvalForLoadedPgn | Updates text content and disabled state of specified button elements. |
| 10342-10353 | `copyEvalsForPaste()` |  | Copies evaluation data to clipboard for pasting into the PGN viewer. |
| 10355-10378 | `drawBoard2Arrow(fromSq, toSq, color)` |  | Draws an SVG arrow on board2 between two specified squares. |
| 10387-10392 | `setVariationArrowsEnabled(on)` |  | Enables or disables variation arrows and persists the setting to localStorage. |
| 10394-10414 | `drawVariationArrows(node)` |  | Draws arrows for non-mainline variation moves on the secondary chess board. |
| 10416-10463 | `board2NextMove()` |  | Navigates to the next move in the tree, handling variations and branches. |
| 10465-10514 | `board2PrevMove()` |  | Navigates to the previous move in the tree, handling variations and branches. |
| 10524-10526 | `mstSideLabel()` |  | Returns the label for the current mistake side filter setting. |
| 10530-10532 | `mstIsMistake(node)` |  | Checks if a move node is marked as a mistake via annotation. |
| 10534-10537 | `mstSideMatches(node)` |  | Checks if a move node matches the current side filter setting. |
| 10541-10550 | `mstMainLine()` |  | Returns the main line of moves as an array of nodes. |
| 10554-10556 | `mstCollect()` |  | Collects main-line mistakes matching the current side filter. |
| 10565-10580 | `mstAnchor()` |  | Finds the main-line anchor node for the current position in variations. |
| 10582-10609 | `mstStep(dir)` |  | Steps to the next or previous mistake in the main line. |
| 10611-10615 | `mstToggleSide()` |  | Cycles the mistake side filter through White, Black, and Both. |
| 10619-10627 | `mstSyncBtn()` |  | Updates the mistake side button label and color based on count. |
| 10640-10652 | `collectMainLineBranchPoints()` |  | Collects main-line nodes that have branch points with multiple children. |
| 10658-10677 | `findCurrentBranchIndex(branchPoints)` |  | Finds the index of the current position within the branch points array. |
| 10682-10691 | `nextVariation()` |  | Jumps to the next main-line move that has a branch point. |
| 10696-10705 | `backVariation()` |  | Jumps to the previous main-line move that has a branch point. |
| 10712-10755 | `collectLocalVariationSequence()` |  | Collects moves in the current variation for local cycling navigation. |
| 10760-10776 | `cycleLocalVariationStep()` |  | Steps to the next node in the local variation sequence, wrapping around. |
| 10782-10796 | `cycleVariationStepOut()` |  | Cycles through a variation and returns to the main line at the end. |
| 10800-10808 | `enterVariationAtCurrentMove()` |  | Enters the first variation of the current main-line move if available. |
| 10813-10830 | `exitVariationToNextMainLineMove()` |  | Exits the current variation to the next main-line move after the branch. |
| 10838-10849 | `enterVariationDown()` |  | Steps into a variation or next sibling move using arrow down logic. |
| 10851-10862 | `exitVariationToBranchMainLineMove()` |  | Exits the current variation to the main-line move at the branch point. |
| 10867-10883 | `updateCurrentGameInfo(reportContent)` |  | Extracts and displays game information from report content in the UI. |
| 10888-10964 | `loadStudyReportFromContent(clipboardText, sourceName = 'clipboard')` |  | Loads an analysis report from clipboard text into the report container. |
| 10972-11056 | `loadFullReportFromContent(text)` |  | Restores full report state including PGN, evals, and coach analysis. |
| 11061-11109 | `openReportFilesModal()` |  | Opens the report files modal and lists loaded report files. |
| 11112-14156 | `window.onload()` |  | Initializes the chess analyzer app, loading modules and setting up auto-play. |
| 11180-11182 | `resetDragBuild()` | window.onload | Resets the drag build state by clearing the window variable. |
| 11185-11192 | `isOnMainline(node)` | window.onload | Checks if a node is on the mainline by verifying ancestor paths. |
| 11195-11205 | `unregisterSubtree(node)` | window.onload | Removes a node and all its descendants from the move node registry. |
| 11208-11226 | `syncTreeAndRender(navigateToNode)` | window.onload | Syncs PGN strings and re-renders the move table after tree modifications. |
| 11229-11281 | `window.showCastleMenu()` | window.onload | Shows or toggles the castling menu for the current chess position. |
| 11284-11358 | `window.applyCastle(san)` | window.onload | Applies a castling move to the current position and updates the tree. |
| 11370-11459 | `handleBoardDrop(source, target, piece)` | window.onload | Handles board drop events to validate and apply moves to the tree. |
| 11481-11501 | `applyMobileBoardSize()` | window.onload | Resizes the chess board elements for mobile screen dimensions. |
| 11598-11631 | `window.loadFenVariantByIndex(idx)` | window.onload | Loads a specific FEN variant by index onto the secondary board. |
| 11641-11649 | `window.openLoadFenModal()` | window.onload | Opens the load FEN modal with an empty focused input field. |
| 11651-11717 | `window.submitLoadFenModal()` | window.onload | Submits FEN input from the modal, parsing and loading variants. |
| 11724-11823 | `window.parseAnalysisReport()` | window.onload | Parses analysis report text into sections for loading into the app. |
| 11844-11891 | `window.loadReportSection()` | window.onload | Loads a selected report section into the board and report view. |
| 11893-11978 | `window.loadHighlightedText()` | window.onload | Loads highlighted text from the report textarea as a variant. |
| 12002-12016 | `copyExportedFen(fen, el)` | window.onload | Copies a FEN string to the clipboard and provides visual feedback. |
| 12024-12027 | `fenQueueUpdateStatus()` | window.onload | Updates the FEN queue status display with the current count. |
| 12030-12047 | `fenQueueAdd(fen)` | window.onload | Adds a FEN to the puzzle queue and persists it to localStorage. |
| 12049-12049 | `fenQueueAddWhite()` | window.onload | Adds the exported White FEN to the puzzle queue. |
| 12050-12050 | `fenQueueAddBlack()` | window.onload | Adds the exported Black FEN to the puzzle queue. |
| 12052-12071 | `fenQueueDownload()` | window.onload | Downloads the FEN puzzle queue as a CSV file. |
| 12073-12079 | `fenQueueClear()` | window.onload | Clears the FEN puzzle queue and removes it from localStorage. |
| 12113-12115 | `lichessFromPosPgn(side)` | window.onload | Generates a PGN header for a Lichess from-position variant. |
| 12116-12123 | `window.copyLichessFromPos(side, btn)` | window.onload | Copies the Lichess from-position PGN to the clipboard. |
| 12125-12139 | `window.buildLichessPlayout(btn)` | window.onload | Builds a Lichess playout from pasted text and anchor steps. |
| 12145-12162 | `window.lichessLinkTargets()` | window.onload | Determines the FEN target for Lichess links based on current move. |
| 12171-12182 | `window.openLichessHere()` | window.onload | Opens a Lichess link for the current position or board state. |
| 12250-12253 | `flashBtn(text)` | window.onload | Temporarily changes a button's text and reverts it after a delay. |
| 12305-12386 | `window.scanReportForPgnVariants()` | window.onload | Scans the report for regular PGN blocks without FEN variants. |
| 12319-12330 | `getNotesFromLinesBefore(lineIndex)` | window.scanReportForPgnVariants | Extracts notes from lines preceding a PGN block in the report. |
| 12388-12421 | `window.loadCurrentPgnVariant()` | window.onload | Loads the current PGN variant onto the board and updates indicators. |
| 12423-12521 | `window.scanReportForFenVariants()` | window.onload | Scans the report for FEN variants and collects them for loading. |
| 12434-12445 | `getNotesFromLinesBefore(lineIndex)` | window.scanReportForFenVariants | Extracts notes from lines preceding a FEN variant in the report. |
| 12523-12556 | `window.loadCurrentFenVariant()` | window.onload | Loads the current FEN variant onto the board and updates indicators. |
| 12565-12754 | `window.scanReportForAllVariants()` | window.onload | Scans the report for all variants in document order. |
| 12582-12590 | `getNotesFromLinesBefore(lineIndex)` | window.scanReportForAllVariants | Extracts notes from lines preceding a variant in the report. |
| 12757-12783 | `window.updateFileSectionHeader(fileSectionIndex)` | window.onload | Updates the file section header display based on the current section. |
| 12786-12815 | `window.navigateToFileSection(sectionIndex)` | window.onload | Navigates to a specific file section and loads its first variant. |
| 12818-12897 | `window.loadCurrentVariant()` | window.onload | Loads the current combined variant onto the board and updates state. |
| 13160-13160 | `text()` | window.onload | Returns a promise resolving to the content of the current object. |
| 13199-13216 | `parseReportFilename(filename)` | window.onload | Parses a report filename to extract date, opponent, color, and opening. |
| 13219-13255 | `populateOpeningDropdown()` | window.onload | Populates the opening dropdown from loaded report files grouped by opening. |
| 14183-14194 | `pgnTabBusy()` |  | Checks if a PGN tab switch is blocked by active processes. |
| 14197-14205 | `pgnTabTitleFromPgn(pgn)` |  | Derives a tab title from PGN headers or event name. |
| 14198-14198 | `grab(tag)` | pgnTabTitleFromPgn | Extracts a specific tag value from PGN header text. |
| 14200-14200 | `ok(s)` | pgnTabTitleFromPgn | Checks if a string is valid and not a placeholder question mark. |
| 14208-14219 | `pgnTabSyncActiveTitle()` |  | Refreshes the active PGN tab title from the current game on the board. |
| 14222-14233 | `pgnTabCapture()` |  | Captures the current window state for a PGN tab snapshot. |
| 14236-14290 | `pgnTabApply(snap)` |  | Applies a PGN tab snapshot to restore the board and report state. |
| 14292-14303 | `pgnTabSwitch(id)` |  | Switches to a different PGN tab, capturing and applying state. |
| 14305-14315 | `pgnTabNew()` |  | Creates a new empty PGN tab and switches to it. |
| 14317-14331 | `pgnTabClose(id, ev)` |  | Closes a PGN tab and switches to the next available one. |
| 14333-14369 | `pgnTabRenderStrip()` |  | Renders the PGN tab strip with buttons for each tab. |
| 14355-14355 | `x.onmouseover()` | pgnTabRenderStrip | Changes the element color to red on mouse over. |
| 14356-14356 | `x.onmouseout()` | pgnTabRenderStrip | Reverts the element color to gray on mouse out. |
| 14357-14357 | `x.onclick(ev)` | pgnTabRenderStrip | Closes the PGN tab when the close button is clicked. |
| 14360-14360 | `btn.onclick()` | pgnTabRenderStrip | Switches to the PGN tab when its button is clicked. |
| 14380-14383 | `pzSaveMsg(msg, color)` |  | Updates the puzzle save status message and color in the UI. |
| 14387-14387 | `puzzleRowUrl(id)` |  | Generates a URL for a puzzle row in the external app. |
| 14389-14410 | `puzzleShowRowLink(divId, id)` |  | Displays a copyable link to a puzzle row in the UI. |
| 14403-14407 | `btn.onclick()` | puzzleShowRowLink | Copies the puzzle row URL to the clipboard with feedback. |
| 14404-14404 | `done()` | btn.onclick | Updates button text to indicate successful copy and reverts after delay. |
| 14412-14417 | `pzSaveCategoryName()` |  | Returns the selected puzzle save category name, sanitizing new entries. |
| 14419-14422 | `pzSaveCategoryChanged()` |  | Toggles the visibility of the new category input based on selection. |
| 14426-14432 | `pzGamePgnWithHeaders()` |  | Generates PGN with headers for the current game on the board. |
| 14434-14438 | `pzSaveCurrentFen()` |  | Returns the FEN of the current move or board position. |
| 14440-14444 | `pzSaveMoveLabel()` |  | Generates a label for the current move including number and annotation. |
| 14447-14459 | `pzSaveContent()` |  | Generates FEN and note content for puzzle saving based on selection. |
| 14463-14467 | `pzSaveRefreshPreview()` |  | Refreshes the puzzle save preview fields with generated content. |
| 14469-14498 | `openPuzzleSaveModal()` |  | Opens the puzzle save modal and sets default options. |
| 14500-14502 | `closePuzzleSaveModal()` |  | Hides the puzzle save modal from the user interface. |
| 14504-14537 | `pzSave()` |  | Saves the current puzzle to the backend and updates status. |
| 14602-14604 | `getProvider(modelId)` |  | Determines the AI provider based on the model ID. |
| 14606-15642 | `ChessChat()` |  | Defines the ChessChat React component with state and UI logic. |
| 14647-14650 | `window.loadCoachReportIntoChat(md)` | ChessChat | Loads a coach report markdown into the chat messages. |
| 14654-14765 | `analyzeWithChessCoach()` | ChessChat | Analyzes content with the Chess Coach using RAG and API. |
| 14768-14778 | `materialFromFen(fen)` | ChessChat | Calculates material balance from a FEN string in pawns. |
| 14781-14787 | `materialNote(fen)` | ChessChat | Generates a plain-English note describing the material balance. |
| 14790-14794 | `evalInWords(cp)` | ChessChat | Converts a centipawn evaluation into a plain-English description. |
| 14800-14831 | `buildCoachInstruction(ctx, evalBefore, evalAfter)` | ChessChat | Builds a coaching instruction string for analyzing a specific move. |
| 14834-15018 | `analyzeCurrentMove()` | ChessChat | Analyzes the currently selected move with coaching context and AI. |
| 15021-15059 | `goDeeper()` | ChessChat | Reanalyzes the last query with a different AI model. |
| 15062-15217 | `retrievePrompt()` | ChessChat | Retrieves and copies the prompt sent to the AI to clipboard. |
| 15220-15263 | `sendMessage()` | ChessChat | Sends a chat message to the AI via the RAG API. |
| 15266-15271 | `handleKeyPress(e)` | ChessChat | Handles Enter key press to send chat messages. |
| 15274-15289 | `buildChatText()` | ChessChat | Builds a text transcript of the chat messages for copying. |
| 15292-15304 | `copyChat()` | ChessChat | Copies the chat transcript to the clipboard with user feedback. |
| 15666-15688 | `gdriveParseCsvRows(text)` |  | Parses CSV text into rows handling quoted fields and line breaks. |
| 15690-15699 | `gdriveParseCsv(text)` |  | Parses full CSV text into an array of row arrays. |
| 15701-15703 | `gdriveSetStatus(msg)` |  | Updates the Google Drive status message displayed on the page. |
| 15705-15707 | `gdriveEscapeHtml(str)` |  | Escapes HTML special characters in a string for safe display. |
| 15710-15729 | `gdriveInitClient()` |  | Initializes Google OAuth token client and handles authentication callbacks. |
| 15715-15726 | `callback(response)` | gdriveInitClient | Handles OAuth success, updates UI, and stores the access token. |
| 15738-15765 | `window.gdriveSignIn()` |  | Toggles Google sign-in state and resets related UI elements. |
| 15767-15770 | `gdrivePickerStatus(message)` |  | Updates the status message in the Google Drive picker modal. |
| 15772-15785 | `gdrivePickerSetMode(mode)` |  | Sets the Google Drive picker mode to read or write. |
| 15787-15801 | `gdrivePickerCurrentGameText()` |  | Retrieves the current game PGN or FEN from various sources. |
| 15803-15807 | `gdrivePickerUseCurrentBoard()` |  | Copies the current board position into the picker write form. |
| 15809-15854 | `gdrivePickerAppendGame()` |  | Appends a new game entry to the selected Google Sheet. |
| 15856-15862 | `gdrivePickerReadLastSelection()` |  | Loads the last selected Google Drive file and sheet from storage. |
| 15864-15873 | `gdrivePickerRememberSelection(sheetName)` |  | Saves the current Google Drive file and sheet selection to storage. |
| 15875-15877 | `gdrivePickerForgetLastSelection()` |  | Removes the saved Google Drive file and sheet selection from storage. |
| 15879-15891 | `gdriveClearPickerSelection()` |  | Resets the Google Drive picker UI to the initial file selection state. |
| 15893-15896 | `window.gdriveClosePicker()` |  | Hides the Google Drive picker modal from the user interface. |
| 15898-15908 | `window.gdriveOpenPicker()` |  | Opens the Google Drive picker modal and restores the last selection. |
| 15910-15929 | `gdrivePickerRestoreLastSelection()` |  | Restores the previously selected Google Drive spreadsheet and sheet. |
| 15931-15981 | `gdrivePickerListFiles(searchText)` |  | Lists or searches Google Drive spreadsheets and displays them in the picker. |
| 15983-16018 | `gdrivePickerSelectFile(file)` |  | Loads a selected Google Drive spreadsheet and displays its sheets. |
| 16020-16026 | `gdrivePickerClearSectionsAfterFiles()` |  | Clears the sheet and card sections of the Google Drive picker. |
| 16028-16034 | `gdrivePickerLooksLikeHeader(row)` |  | Detects if a spreadsheet row contains standard header keywords. |
| 16036-16092 | `gdrivePickerRenderCards(sheetName)` |  | Renders spreadsheet data as interactive cards in the Google Drive picker. |
| 16094-16121 | `gdrivePickerLoadCard(record)` |  | Loads a selected card's content into the input fields and board. |
| 16166-16194 | `gdriveLoadSpreadsheet(fileId, fileName)` |  | Downloads and parses a Google Drive spreadsheet into a workbook object. |
| 16197-16292 | `gdriveRenderSheet(sheetName)` |  | Renders a spreadsheet sheet as an HTML table with clickable rows. |
| 16295-16379 | `gdriveNavigateToRow(rowIndex)` |  | Navigates to a specific row in the table and loads its content. |
| 16444-16453 | `window.gdriveCopyAll()` |  | Copies the entire selected spreadsheet sheet to the clipboard as CSV. |
| 16456-16500 | `window.gdriveSaveRow()` |  | Appends a new row of data to the current Google Sheet. |
| 16503-16553 | `window.gdriveReplaceRow()` |  | Replaces the currently selected row in the Google Sheet with new data. |
| 16556-16563 | `window.gdriveClear()` |  | Clears the Google Drive table area and input fields. |
| 16579-16585 | `getTypedChess()` |  | Initializes and returns the typed chess game object. |
| 16587-16590 | `setTypedStatus(msg)` |  | Updates the status message for the typed move input. |
| 16592-16595 | `syncBoardFromTypedChess()` |  | Syncs the secondary chess board position with the typed chess game. |
| 16598-16610 | `window.toggleBoard2Compact()` |  | Toggles the compact size of the secondary chess board. |
| 16612-16675 | `window.applyTypedMove()` |  | Applies typed moves to the chess game and updates the board. |
| 16677-16686 | `window.copyTypedStatusAndOpenEditor()` |  | Copies the typed move status and opens a Lichess editor. |
| 16688-16698 | `window.undoTypedMove()` |  | Undoes the last typed move and updates the board and status. |
| 16700-16704 | `getPgnSummary()` |  | Generates a PGN summary string from the current typed chess game. |
| 16713-16718 | `setSfStatus(msg)` |  | Updates the status message for the Stockfish game and practice mode. |
| 16720-16745 | `window.startStockfishGame()` |  | Starts a new Stockfish game from the initial position. |
| 16747-16762 | `window.startStockfishFromPosition()` |  | Starts a Stockfish game from the current board position. |
| 16765-16786 | `window.startStockfishFromFen(fen, playAs, level)` |  | Starts a Stockfish game from a specific FEN string. |
| 16788-16792 | `window.stopStockfishGame()` |  | Stops the active Stockfish game and resets the engine state. |
| 16801-16803 | `practiceMoveLabel(n)` |  | Formats a move label with number, side, and SAN notation. |
| 16806-16810 | `practiceBlocksNav()` |  | Prevents navigation during practice mode and shows a warning toast. |
| 16817-16836 | `practiceSnippet(startFen, sans, meta)` |  | Generates a PGN snippet for a practice game with metadata. |
| 16829-16829 | `q(v)` | practiceSnippet | Replaces double quotes with single quotes in a string. |
| 16838-16842 | `practiceChosenStartNode()` |  | Determines the starting node for a practice game based on user choice. |
| 16845-16848 | `practiceSyncSide()` |  | Sets the default practice side to match the side to move. |
| 16850-16868 | `openPracticeModal()` |  | Opens the practice modal and configures it for the selected move. |
| 16855-16855 | `sideName(fen)` | openPracticeModal | Returns the side name (White/Black) based on the FEN string. |
| 16870-16901 | `practiceStart()` |  | Starts a practice game against Stockfish from the selected node. |
| 16903-16929 | `practiceShowResult()` |  | Displays the result of the practice game in the modal. |
| 16933-16937 | `practiceSaveMsg(msg, color)` |  | Updates the status message for saving a practice snippet. |
| 16939-16944 | `practiceSaveCategoryName()` |  | Retrieves the category name for saving a practice snippet. |
| 16946-16949 | `practiceSaveCategoryChanged()` |  | Toggles the visibility of the new category input field. |
| 16951-16975 | `practiceSaveInit()` |  | Initializes the practice save form with default values. |
| 16977-17010 | `practiceSave()` |  | Saves the practice snippet to the puzzles table via API. |
| 17013-17016 | `practiceRefreshResult()` |  | Refreshes the practice result display when the engine replies. |
| 17018-17020 | `practiceOnGameOver()` |  | Triggers the practice result display after the game ends. |
| 17022-17036 | `practiceCopyText(text, btn, label)` |  | Copies text to clipboard with a fallback for older browsers. |
| 17023-17023 | `done()` | practiceCopyText | Updates the button text to indicate successful copy. |
| 17025-17033 | `fallback()` | practiceCopyText | Falls back to execCommand for copying text when clipboard API fails. |
| 17038-17040 | `practiceCopy(btn)` |  | Copies the practice result text to the clipboard. |
| 17047-17049 | `practiceFlatten(text)` |  | Flattens text into a single line by replacing whitespace. |
| 17055-17063 | `practiceToggleFlatten(btn)` |  | Toggles the display of the flattened single-line practice output. |
| 17065-17075 | `practiceSyncOneLine()` |  | Syncs the flattened single-line output with the practice result text. |
| 17077-17079 | `practiceCopyOneLine(btn)` |  | Copies the flattened single-line practice output to the clipboard. |
| 17084-17106 | `coachPgnParseComments(text)` |  | Parses PGN comments into a structured object by move number. |
| 17094-17097 | `field(label)` | coachPgnParseComments | Extracts a specific field value from parsed PGN comment body. |
| 17098-17098 | `clean(t)` | coachPgnParseComments | Cleans up formatting characters from a PGN comment string. |
| 17107-17148 | `coachPgnMerge()` |  | Merges PGN moves with parsed comments and updates the output. |
| 17149-17149 | `openCoachPgnModal()` |  | Opens the coach PGN modal and focuses the input field. |
| 17150-17156 | `coachPgnToggleLine()` |  | Toggles the single-line mode for the coach PGN output. |
| 17157-17160 | `coachPgnClear()` |  | Clears the coach PGN input, output, and status fields. |
| 17161-17167 | `coachPgnCopy(btn)` |  | Copies the coach PGN output to the clipboard. |
| 17163-17163 | `done()` | coachPgnCopy | Updates the button text to indicate successful copy. |
| 17164-17164 | `fallback()` | coachPgnCopy | Falls back to execCommand for copying PGN output text. |
| 17171-17174 | `oneLineFlatten(text)` |  | Flattens text to a single line, optionally stripping tags. |
| 17175-17180 | `oneLineCopyText(text, btn, label)` |  | Copies text to clipboard with a fallback for older browsers. |
| 17176-17176 | `done()` | oneLineCopyText | Updates the button text to indicate successful copy. |
| 17177-17177 | `fallback()` | oneLineCopyText | Falls back to execCommand for copying one-line output text. |
| 17181-17184 | `openOneLineModal()` |  | Opens the one-line conversion modal and focuses the input. |
| 17185-17187 | `oneLineConvert()` |  | Converts the input text to a single line and displays it. |
| 17188-17194 | `oneLineToggleTags()` |  | Toggles the tag stripping option for one-line conversion. |
| 17195-17203 | `oneLinePaste(btn)` |  | Pastes clipboard content, converts it, and copies the result. |
| 17204-17206 | `oneLineCopy(btn)` |  | Copies the one-line output to the clipboard. |
| 17208-17226 | `practiceBack()` |  | Exits practice mode, stops the engine, and restores the board. |
| 17230-17236 | `openGotoMove()` |  | Opens the goto move modal and focuses the input field. |
| 17237-17237 | `closeGotoMove()` |  | Closes the goto move modal. |
| 17238-17242 | `gotoMoveKey(e)` |  | Handles keyboard events for the goto move modal. |
| 17243-17260 | `gotoMoveCommit()` |  | Navigates to the specified move number in the game tree. |
| 17264-17264 | `window.openHintsModal()` |  | Opens the hints modal displaying keyboard shortcuts. |
| 17289-17372 | `makeStockfishMove()` |  | Makes a move using the Stockfish engine and updates the board. |
| 17316-17359 | `handler(e)` | makeStockfishMove | Handles the Stockfish engine response and applies the best move. |
| 17378-17428 | `patchedBoardDrop(source, target, piece)` |  | Intercepts board drops during Stockfish games to enforce turn order. |
| 17460-17476 | `window.setBoard2MoveMode(mode)` |  | Reinitializes the secondary board with the specified move mode. |
| 17627-17627 | `$(id)` |  | Shorthand function to get a DOM element by ID. |
| 17628-17628 | `esc(s)` |  | Escapes HTML special characters in a string for safe display. |
| 17629-17629 | `save()` |  | Saves the print list to local storage and refreshes the count. |
| 17630-17630 | `refreshCount()` |  | Updates the print button text with the current list length. |
| 17634-17654 | `boardSvg(fen, black, css)` |  | Generates an SVG representation of a chess board from a FEN. |
| 17655-17655 | `infoLine(p)` |  | Generates an info line string for a print list position. |
| 17659-17668 | `currentPosition()` |  | Retrieves the current board position, side to move, and label. |
| 17672-17677 | `currentGameName()` |  | Retrieves the current game name from the dropdown and details. |
| 17681-17686 | `markSel()` |  | Highlights the selected node in the print list moves box. |
| 17687-17712 | `buildMoves()` |  | Builds a copy of the move table for the print list. |
| 17728-17733 | `window.ppToggleMoves()` |  | Toggles the visibility of the moves selection box in the print list. |
| 17735-17750 | `window.ppOpenAdd()` |  | Opens the add position modal and pre-fills it with current data. |
| 17754-17756 | `window.ppDraftSave()` |  | Saves the print list draft comment to local storage. |
| 17759-17768 | `window.ppFillBetter()` |  | Fills the back side of the print card with the better line. |
| 17771-17775 | `window.ppOneShot()` |  | Opens the add modal and fills the better line in one click. |
| 17776-17776 | `window.ppCloseAdd()` |  | Closes the add position modal and clears the pending state. |
| 17777-17786 | `window.ppConfirmAdd()` |  | Confirms adding a position to the print list and saves it. |
| 17788-17800 | `renderList()` |  | Renders the print list items and summary in the modal. |
| 17801-17802 | `window.ppOpenList()` |  | Opens the print list modal and renders the current list. |
| 17803-17803 | `window.ppCloseList()` |  | Closes the print list modal. |
| 17804-17804 | `window.ppComment(i, v)` |  | Updates the comment for a specific position in the print list. |
| 17805-17805 | `window.ppRemove(i)` |  | Removes a position from the print list and re-renders it. |
| 17806-17810 | `window.ppClear()` |  | Clears the entire print list after a confirmation click. |
| 17816-17832 | `cardHtml(p, n, side)` |  | Generates HTML for a print card front or back side. |
| 17836-17836 | `plyText(n)` |  | Formats a move label with number, side, and SAN notation. |
| 17837-17843 | `lineText(first)` |  | Generates a text string for a line of moves. |
| 17845-17870 | `window.ppAutoFill()` |  | Identifies main-line mistakes with better lines for auto-filling. |
| 17848-17848 | `ok(a)` | window.ppAutoFill | Checks if a move annotation matches the selected mistake pattern. |
| 17871-17871 | `window.ppAutoAll()` |  | Selects all auto-fill candidates in the print list. |
| 17872-17883 | `window.ppAutoAdd()` |  | Adds selected auto-fill candidates to the print list. |
| 17887-17897 | `window.ppExportJson()` |  | Exports the print list and line snippet to a JSON file. |
| 17899-17909 | `applyLoaded(data)` |  | Replaces the print list with data loaded from a JSON file. |
| 17910-17922 | `window.ppLoadJson(inp)` |  | Loads a print list from a selected JSON file. |
| 17915-17920 | `rd.onload()` | window.ppLoadJson | Handles the file read event to parse and apply JSON data. |
| 17924-17951 | `printHtml(duplex)` |  | Generates HTML for printing the list on duplex or single-sided sheets. |
| 17952-17959 | `window.ppPrint()` |  | Prints the list by opening a hidden iframe with the HTML. |
| 17956-17956 | `f.onload()` | window.ppPrint | Triggers the print dialog in the iframe and removes it later. |
| 17964-17964 | `lineSave()` |  | Saves the print line snippet data to local storage. |
| 17967-18017 | `parseLine(text)` |  | Parses a text snippet into positions and moves for the print line. |
| 18018-18033 | `lineRender()` |  | Renders the print line boards with removal options. |
| 18034-18037 | `lineParseNow()` |  | Parses the print line text and updates the positions and moves. |
| 18038-18050 | `window.ppOpenLine()` |  | Opens the print line modal and restores the saved state. |
| 18051-18051 | `window.ppCloseLine()` |  | Closes the print line modal. |
| 18052-18052 | `window.ppLineGameChanged()` |  | Saves the print line game name to local storage. |
| 18053-18053 | `window.ppLineChanged()` |  | Re-parses the print line text and resets the removal set. |
| 18054-18054 | `window.ppLineRemove(i)` |  | Marks a print line board for removal and re-renders. |
| 18055-18055 | `window.ppLineRestore()` |  | Restores all removed print line boards and re-renders. |
| 18056-18056 | `window.ppLineFlip()` |  | Flips the orientation of the print line boards. |
| 18061-18061 | `lineSetSave()` |  | Saves the print line set to local storage. |
| 18062-18062 | `lineSetLoad()` |  | Loads the print line set from local storage. |
| 18063-18075 | `lineSetRender()` |  | Renders the saved print line set in the modal. |
| 18076-18083 | `window.ppLineAddToSet()` |  | Adds or updates the current print line in the set. |
| 18084-18092 | `window.ppLinePick(i)` |  | Loads a selected print line from the set into the editor. |
| 18093-18098 | `window.ppLineDel(i, ev)` |  | Deletes a print line from the set and re-renders. |
| 18101-18111 | `lineSheetsHtml(allCells, per)` |  | Generates HTML for printable line sheets with move chunks. |
| 18112-18131 | `linePrintHtml(sheets)` |  | Generates print-ready HTML with CSS for line sheets. |
| 18128-18128 | `f.onload()` | linePrintHtml | Triggers print dialog in iframe and removes it later. |
| 18132-18138 | `window.ppLinePrint()` |  | Prints current line positions excluding removed ones. |
| 18139-18153 | `window.ppLinePrintSet()` |  | Prints saved line sets, skipping empty entries. |
| 18166-18187 | `buildCaptureList()` |  | Builds list of main line and variation nodes. |
| 18190-18200 | `walkVariation(node, list)` |  | Recursively walks variation branches depth-first adding nodes to list. |
| 18203-18233 | `getMoveLabel(node, isVariation, flatIndex)` |  | Generates move label text and colors for a node. |
| 18235-18380 | `downloadBoardImages()` |  | Downloads board images as a zip file. |
| 18427-18427 | `$m(id)` |  | Shorthand function to get DOM element by ID. |
| 18428-18428 | `esc(s)` |  | Escapes HTML special characters in a string. |
| 18434-18439 | `fenWithTurn(fen, color)` |  | Modifies FEN string to set turn and reset clocks. |
| 18449-18461 | `attackersOf(fen, square, color)` |  | Finds attackers of a square using legal move generation. |
| 18463-18472 | `kingSquare(fen, color)` |  | Finds the square of the king for a given color. |
| 18477-18493 | `targetsOf(fen, from, victimColor)` |  | Finds capture targets for a piece from a square. |
| 18495-18510 | `uciLineToSan(fen, uci, max)` |  | Converts UCI move sequence to SAN notation. |
| 18516-18519 | `posBase(fen)` |  | Creates base FEN with reset clocks for branch notes. |
| 18521-18534 | `fromPos(baseFen, sanList)` |  | Generates PGN snippet with FEN and move list. |
| 18538-18556 | `buildPlies(baseFen, sanList)` |  | Builds array of FENs for each ply in a line. |
| 18558-18564 | `chainSan(first, max)` |  | Collects SAN moves from a node chain. |
| 18568-18571 | `siblingLines(node)` |  | Gets sibling variation lines from a move tree node. |
| 18573-18577 | `branch(baseFen, sanList, label, source)` |  | Creates a branch object with FEN, moves, and notes. |
| 18580-18620 | `tagMistake(fenAfter, refSan, myColor)` |  | Tags a mistake based on engine refutation line. |
| 18624-18627 | `myColorGuess()` |  | Guesses user's color from board orientation. |
| 18629-18632 | `window.mmOpen()` |  | Opens the mistake modal and runs analysis. |
| 18639-18645 | `mmHeadOf(node)` |  | Finds the head move of a variation branch. |
| 18646-18646 | `window.mmClose()` |  | Hides the mistake modal. |
| 18648-18790 | `window.mmRun()` |  | Runs analysis on the current move tree. |
| 18687-18687 | `setStatus(s)` | window.mmRun | Updates the status text in the mistake modal. |
| 18711-18715 | `lossAt(i)` | window.mmRun | Calculates evaluation loss for a move in centipawns. |
| 18795-18827 | `boardSvgMm(fen, flipped)` |  | Generates inline SVG board from FEN string. |
| 18833-18851 | `materialHtml(fen, side)` |  | Generates HTML for captured pieces and material lead. |
| 18853-18853 | `mmToast(m)` |  | Shows a toast message if the function exists. |
| 18860-18867 | `noteEval(fen, r)` |  | Stores evaluation in global map, keeping deeper searches. |
| 18871-18882 | `mmEvalOf(fen)` |  | Looks up evaluation for a FEN from global maps. |
| 18886-18890 | `cpText(cp)` |  | Formats centipawn value as text with side names. |
| 18893-18909 | `evalBarHtml(fen)` |  | Generates HTML for an evaluation bar. |
| 18914-18935 | `evalTrail(plies)` |  | Generates evaluation trail points for a line. |
| 18945-18969 | `evalPlies(plies, label, onTick)` |  | Evaluates plies using analysis pool, returning count. |
| 18971-18988 | `window.mmLineEval()` |  | Evaluates all positions in the current pane. |
| 18990-19050 | `renderPane()` |  | Renders the pane with moves and evaluations. |
| 19052-19062 | `window.mmPlay(mi, bi)` |  | Loads a branch into the pane for review. |
| 19063-19067 | `window.mmGo(i)` |  | Navigates to a specific ply in the pane. |
| 19068-19068 | `window.mmStep(d)` |  | Steps forward or backward in the pane. |
| 19069-19069 | `window.mmFlip()` |  | Flips the board orientation in the pane. |
| 19070-19070 | `window.mmCopyFen()` |  | Copies the current FEN to the clipboard. |
| 19071-19071 | `window.mmCopySnippet()` |  | Copies the current snippet to the clipboard. |
| 19072-19085 | `window.mmToBoard()` |  | Sends current pane position to the main board. |
| 19114-19114 | `label(n)` |  | Formats a move label with number and annotation. |
| 19115-19115 | `pawns(cp)` |  | Converts centipawns to pawns with two decimals. |
| 19118-19121 | `lineText(san)` |  | Truncates long move lists for display. |
| 19123-19146 | `branchHtml(mi, bi, b)` |  | Generates HTML for a branch in the review list. |
| 19148-19211 | `render(list, mine, thresholdCp)` |  | Renders the mistake review list with summaries. |
| 19218-19233 | `window.mmJump(i)` |  | Jumps to a mistake position on the main board. |
| 19238-19244 | `materialSign(fen)` |  | Calculates material advantage sign for a FEN. |
| 19246-19248 | `materialWord(sign)` |  | Formats material advantage sign as text. |
| 19255-19258 | `sanDest(san)` |  | Extracts destination square from SAN move string. |
| 19260-19282 | `materialPoints(plies)` |  | Identifies material change points in a line. |
| 19284-19288 | `materialTrail(b)` |  | Generates material trail text for a branch. |
| 19295-19312 | `materialNet(b, fromFen)` |  | Calculates net material change for a branch. |
| 19320-19339 | `boardFacts(fen)` |  | Extracts board facts like pawns and open files. |
| 19330-19330 | `has(col, f)` | boardFacts | Checks if a color has a pawn on a file. |
| 19341-19352 | `kingZone(bf, col)` |  | Describes king zone pawn structure for a color. |
| 19354-19366 | `structureText(fen)` |  | Generates text describing pawn structure and open files. |
| 19356-19356 | `list(st)` | structureText | Filters files by their state in board facts. |
| 19374-19387 | `whoMoved(fen, sanList)` |  | Describes moves in a list with piece names. |
| 19389-19395 | `fileChanges(fenA, fenB)` |  | Describes file state changes between two FENs. |
| 19399-19444 | `noteText(f)` |  | Generates branch notes text for a mistake. |
| 19446-19450 | `copyOut(text, msg)` |  | Copies text to clipboard and shows toast. |
| 19452-19456 | `window.mmNote(i)` |  | Copies branch notes for a specific mistake. |
| 19463-19468 | `liveNode(f)` |  | Gets the live node from the registry. |
| 19470-19474 | `commentOf(f)` |  | Gets the comment for a mistake node. |
| 19476-19487 | `window.mmComment(i)` |  | Opens comment modal seeded with AI explanation. |
| 19490-19492 | `window.mmRerender()` |  | Re-renders the mistake modal if it is open. |
| 19494-19503 | `window.mmCopy()` |  | Copies all mistake notes to the clipboard. |
| 19546-19551 | `mmProvider()` |  | Determines the AI provider based on settings. |
| 19554-19573 | `mmOllamaModel(force)` |  | Fetches and selects an Ollama model. |
| 19563-19563 | `pick(l)` | mmOllamaModel | Selects the largest model from a list. |
| 19575-19591 | `mmShowProvider()` |  | Updates UI to show current AI provider status. |
| 19593-19597 | `window.mmPickModel(name)` |  | Sets the selected Ollama model and re-renders. |
| 19599-19604 | `window.mmSetProvider(useOllama)` |  | Sets the AI provider and updates UI. |
| 19609-19612 | `mmAiName()` |  | Returns the name of the current AI provider. |
| 19614-19616 | `mmKey()` |  | Gets the API key for the current provider. |
| 19618-19633 | `ollamaChat(messages)` |  | Sends chat request to Ollama API. |
| 19635-19643 | `mmCredential()` |  | Gets or prompts for the API credential. |
| 19645-19652 | `explainHtml(f)` |  | Generates HTML for AI explanation status. |
| 19657-19668 | `branchGain(b, side, fromFen)` |  | Calculates evaluation swing and material gain for a branch. |
| 19674-19680 | `measureForExplain(f)` |  | Measures punishment line before explaining a mistake. |
| 19682-19716 | `askOpenAI(f, key)` |  | Asks OpenAI to explain a mistake. |
| 19718-19736 | `window.mmExplain(i)` |  | Explains a specific mistake using AI. |
| 19740-19766 | `window.mmExplainAll()` |  | Explains all untagged mistakes using AI. |
| 19777-19785 | `outcomeOf(board, capped, cancelled)` |  | Determines game outcome from board state. |
| 19787-19813 | `playOutFrom(fen, maxPlies, onTick)` |  | Plays out a line using the engine. |
| 19815-19853 | `window.mmPlayOut(mi, bi)` |  | Plays out a branch in the review. |
| 19861-19874 | `mmLichessUrls(fen)` |  | Generates Lichess analysis URLs for a FEN. |
| 19865-19865 | `mk(c)` | mmLichessUrls | Constructs a Lichess URL component from FEN parts. |
| 19878-19881 | `window.mmCloseMenu()` |  | Removes the context menu from the DOM. |
| 19883-19926 | `window.mmChipMenu(e, i)` |  | Shows a context menu for a ply chip. |
| 19893-19896 | `item(label, mark)` | window.mmChipMenu | Creates a context menu item HTML element. |
| 19934-19934 | `review()` |  | Exposes review data and functions globally. |
| 19935-19935 | `pane()` |  | Exposes the current pane state globally. |
| 19951-19953 | `sqName(f, r)` |  | Converts file and rank indices to square name. |
| 19956-19974 | `attacksFrom(pos, from)` |  | Calculates squares attacked by a piece. |
| 19959-19959 | `step(d)` | attacksFrom | Adds a single step square to the attack list. |
| 19960-19967 | `slide(d)` | attacksFrom | Adds sliding squares to the attack list. |
| 19976-19985 | `buildMap(pos)` |  | Builds a map of attacks and defenders. |
| 19987-19987 | `sides()` |  | Returns the list of sides to analyze. |
| 19989-19994 | `el(css, cls)` |  | Creates a styled absolute positioned div element. |
| 19996-19998 | `clearMarks(cls)` |  | Removes DOM elements with a specific class. |
| 20000-20000 | `squareEl(sq)` |  | Gets the DOM element for a chess square. |
| 20002-20031 | `draw(force)` |  | Draws pressure marks on the board. |
| 20033-20035 | `hideMarks()` |  | Hides pressure highlight marks. |
| 20037-20054 | `showMarks(cell)` |  | Shows attack and defense marks for a square. |
| 20056-20059 | `mark(sq, css)` |  | Adds a highlight mark to a square. |
| 20063-20089 | `watch()` |  | Watches board DOM changes to trigger redraws. |
| 20074-20074 | `mine(n)` | watch | Checks if a DOM node is a pressure mark. |
| 20091-20101 | `window.togglePressure()` |  | Toggles the pressure analysis overlay on the board. |
| 20102-20102 | `window.drawPressure()` |  | Forces a redraw of pressure marks. |

## pgn_single_line.html

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 54-57 | `flatten(text)` |  | Flattens PGN text into a single line. |
| 59-61 | `setStatus(msg)` |  | Updates the status text element. |

## play-vs-ai.html

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 219-273 | `makeEngine()` |  | Creates a chess engine worker wrapper. |
| 222-225 | `w.onmessage(e)` | makeEngine | Handles messages from the engine worker. |
| 226-226 | `send(s)` | makeEngine | Sends a command to the engine worker. |
| 227-230 | `waitFor(pred)` | makeEngine | Waits for a specific engine response. |
| 228-228 | `f(l)` | waitFor | Filters listeners and resolves promise on match. |
| 236-241 | `run(task)` | makeEngine | Queues an engine task with epoch checking. |
| 242-247 | `setOptions(opts)` | makeEngine | Sets engine options and waits for ready. |
| 248-271 | `analyze(fen, { depth, movetime, multipv = 1, onUpdate }...)` | makeEngine | Analyzes a position with the engine. |
| 253-253 | `sorted()` | analyze | Sorts analysis lines by multipv index. |
| 254-263 | `onInfo(l)` | analyze | Parses engine info lines for analysis. |
| 272-272 | `cancel()` | makeEngine | Returns engine control object with cancel. |
| 280-280 | `$(id)` |  | Shorthand function to get DOM element by ID. |
| 283-283 | `sleep(ms)` |  | Creates a promise that resolves after a delay. |
| 284-284 | `uciObj(u)` |  | Converts UCI move string to object. |
| 285-285 | `other(c)` |  | Returns the opposite color. |
| 286-286 | `esc(s)` |  | Escapes HTML special characters in a string. |
| 289-293 | `toCp(line)` |  | Converts engine line score to centipawns. |
| 294-294 | `winPct(cp)` |  | Converts centipawns to win percentage. |
| 295-298 | `fmt(cp)` |  | Formats centipawn value for display. |
| 299-299 | `whitePov(cp, fen)` |  | Converts centipawns to White's perspective. |
| 300-304 | `pvSan(fen, pv, n = 5)` |  | Converts UCI principal variation to SAN moves. |
| 305-316 | `lineText(fen, moves)` |  | Formats move list with move numbers. |
| 317-317 | `moveLabel(ply, san)` |  | Formats a move label with number and SAN. |
| 319-324 | `levelConfig(L)` |  | Configures engine strength based on level. |
| 328-350 | `findThreat(engine, fen, baseLine)` |  | Finds threats by analyzing a null move. |
| 357-357 | `newChess()` |  | Creates a new Chess instance from start FEN. |
| 358-366 | `setStartFen(fen)` |  | Sets the starting FEN for the game. |
| 367-367 | `absPly(i)` |  | Converts game ply index to absolute ply. |
| 368-368 | `plyIsWhite(i)` |  | Checks if a ply is White's move. |
| 369-369 | `plyMoveNo(i)` |  | Gets the move number for a ply. |
| 392-395 | `savePrefs()` |  | Saves user preferences to local storage. |
| 398-398 | `mainLen()` |  | Returns the length of the main game history. |
| 399-399 | `isLive()` |  | Checks if the view is live. |
| 400-400 | `posAtPly(p)` |  | Gets the chess position at a specific ply. |
| 401-401 | `displayChess()` |  | Returns the chess instance for display. |
| 402-402 | `displayPly()` |  | Returns the ply index for display. |
| 403-403 | `sideName(c)` |  | Returns the name for a side. |
| 404-404 | `cacheEntry(fen)` |  | Gets or creates a cache entry for a FEN. |
| 409-412 | `xyToSq(x, y)` |  | Converts board coordinates to square name. |
| 413-416 | `sqToXY(sq)` |  | Converts square name to board coordinates. |
| 417-431 | `buildBoard()` |  | Builds the HTML structure for the board. |
| 434-471 | `renderBoard()` |  | Renders pieces and highlights on the board. |
| 473-497 | `renderMoves()` |  | Renders the move list with annotations. |
| 479-483 | `cell(j)` | renderMoves | Generates HTML for a single move cell. |
| 495-495 | `$('exitExplore').onclick()` | renderMoves | Sets click handler to exit exploration. |
| 499-511 | `renderNav()` |  | Updates navigation buttons and status text. |
| 513-520 | `render()` |  | Updates the entire UI display. |
| 522-522 | `setStatus(s)` |  | Updates the status text element. |
| 523-531 | `updateTags()` |  | Updates player name tags on the board. |
| 533-544 | `setEval(whiteCp)` |  | Updates the evaluation bar height, position, and text based on centipawn score. |
| 547-552 | `setView(p, arr = [])` |  | Sets the view ply, clears selection state, and triggers a board render. |
| 553-563 | `step(d)` |  | Navigates through game moves or explores side lines by a given direction. |
| 564-564 | `$('navFirst').onclick()` |  | Navigates to the first move of the game. |
| 565-565 | `$('navPrev').onclick()` |  | Navigates to the previous move in the game history. |
| 566-566 | `$('navNext').onclick()` |  | Navigates to the next move in the game history. |
| 567-567 | `$('navLast').onclick()` |  | Navigates to the last move of the game. |
| 588-620 | `scheduleAnalysis()` |  | Schedules engine analysis for the current position, updating the evaluation bar. |
| 607-607 | `take(lines)` | scheduleAnalysis | Updates the analysis cache entry with new lines if they are deeper. |
| 610-610 | `onUpdate(lines)` | scheduleAnalysis | Updates the analysis cache and triggers a position update if the request is current. |
| 621-627 | `posUpdated(fen)` |  | Updates the evaluation bar and board if the position matches the current display. |
| 629-656 | `renderPos()` |  | Renders the position analysis card, including evaluation, checkmate status, and move history. |
| 668-683 | `addTip({ cls, title, sub, body, ply, actions = [] })` |  | Adds a new tip to the feed with optional actions and position link. |
| 677-677 | `b.onclick(ev)` | addTip | Creates and attaches click handlers for action buttons within a tip. |
| 680-680 | `d.onclick()` | addTip | Navigates to the position associated with a clicked tip. |
| 686-698 | `newGame()` |  | Initializes a new chess game, resets state, and starts play. |
| 699-702 | `continuePlay()` |  | Continues the game by triggering an AI move or starting the user's turn. |
| 704-715 | `startUserTurn()` |  | Starts the user's turn, analyzing the position and checking for threats. |
| 717-728 | `checkThreat(fen, tok)` |  | Checks for opponent threats and adds a warning tip if found. |
| 730-745 | `onUserMove(move)` |  | Processes a user move, updates state, and triggers review or AI response. |
| 747-806 | `review(move, ply, fenBefore, fenAfter, preRes, postRes)` |  | Reviews a user move, comparing it to the engine's best line. |
| 809-809 | `pickPraise()` |  | Selects a random praise message from a predefined list. |
| 811-829 | `openingTip(move, ply)` |  | Provides opening tips based on the move played and game history. |
| 813-813 | `once(key, txt)` | openingTip | Ensures a tip is shown only once by tracking it in a set. |
| 831-854 | `aiMove(tok)` |  | Executes an AI move, optionally random, and updates the game state. |
| 856-878 | `finishGame(silent)` |  | Finishes the game, determines the result, and displays a summary. |
| 881-892 | `restartFrom(sans)` |  | Restarts the game from a specific move list, preserving shared history. |
| 893-899 | `takeback(toPly)` |  | Takes back moves to a specific ply or the user's last move. |
| 900-900 | `$('resumeBtn').onclick()` |  | Resumes the game from the currently displayed position. |
| 903-918 | `setMode(m, quiet)` |  | Switches between play and analyze modes, updating UI and state. |
| 919-919 | `b.onclick()` |  | Attaches click handlers to mode buttons to switch game modes. |
| 923-928 | `sqAt(cx, cy)` |  | Converts mouse coordinates to a chess square on the board. |
| 929-932 | `canInput()` |  | Determines if user input is allowed based on game mode and state. |
| 933-933 | `movable()` |  | Returns the color of the side that can move in the current mode. |
| 934-938 | `select(sq)` |  | Selects a square, calculates legal moves, and updates the board display. |
| 940-959 | `boardMove(from, to)` |  | Processes a board move in play or analyze mode, updating the game state. |
| 993-993 | `$('lvl').oninput(e)` |  | Updates the AI level, UI tags, and saves preferences on input change. |
| 996-996 | `b.onclick()` |  | Sets the user's preferred color and saves the preference. |
| 998-1001 | `$('newBtn').onclick()` |  | Starts a new game, validating and applying a custom starting FEN. |
| 1002-1002 | `$('startFenClear').onclick()` |  | Clears the starting FEN input and starts a new game. |
| 1003-1005 | `showStartMsg()` |  | Displays a message indicating the starting position and side to move. |
| 1011-1011 | `$('undoBtn').onclick()` |  | Triggers a takeback to the user's last move. |
| 1012-1012 | `$('flipBtn').onclick()` |  | Flips the board orientation and updates the display. |
| 1014-1014 | `$('optEval').onchange()` |  | Toggles the visibility of the evaluation bar and saves the preference. |
| 1015-1029 | `$('hintBtn').onclick()` |  | Provides a hint by analyzing the position and displaying the best move. |
| 1034-1047 | `lineLink(fen, moves, id)` |  | Generates HTML for a move line, linking moves to their positions. |
| 1048-1062 | `lineSteps(id)` |  | Generates a list of position steps for a registered move line. |
| 1063-1072 | `miniBoard(fen, last)` |  | Generates HTML for a mini chess board showing a specific position. |
| 1091-1097 | `placePop(x, y)` |  | Positions a popup element on the screen, avoiding edges. |
| 1119-1129 | `openLine(id, at = 0, autoplay = true)` |  | Opens a line modal, displaying and optionally playing a move sequence. |
| 1130-1130 | `closeLine()` |  | Closes the line modal and stops any ongoing playback. |
| 1131-1131 | `lmGo(i)` |  | Navigates to a specific step in the line modal. |
| 1132-1144 | `lmRender()` |  | Renders the current step of the line in the modal. |
| 1145-1145 | `lmStop()` |  | Stops the line playback timer and updates the play button. |
| 1146-1151 | `lmPlay()` |  | Starts or resumes the line playback timer. |
| 1156-1156 | `stopPlayout()` |  | Stops the engine playout process if it is running. |
| 1157-1200 | `playOut(srcId)` |  | Plays out a line using the engine, extending it as needed. |
| 1201-1201 | `$('lmPlayout').onclick()` |  | Toggles the engine playout for the current line. |
| 1202-1202 | `$('lmPlay').onclick()` |  | Toggles the line playback timer. |
| 1203-1203 | `$('lmFirst').onclick()` |  | Navigates to the first step in the line modal. |
| 1204-1204 | `$('lmPrev').onclick()` |  | Navigates to the previous step in the line modal. |
| 1205-1205 | `$('lmNext').onclick()` |  | Navigates to the next step in the line modal. |
| 1206-1206 | `$('lmLast').onclick()` |  | Navigates to the last step in the line modal. |
| 1212-1223 | `buildPgn()` |  | Builds a PGN string from the current game history and metadata. |
| 1215-1215 | `pad(n)` | buildPgn | Pads a number to two digits with leading zeros. |
| 1224-1233 | `$('copyPgnBtn').onclick()` |  | Copies the game PGN to the clipboard and shows a status message. |
| 1242-1246 | `set(c)` |  | Toggles the collapsed state of a UI card and updates its button. |
| 1247-1251 | `toggle()` |  | Toggles a card's collapsed state and saves the preference to localStorage. |

## previous_analyze_game.js

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 28-42 | `parseScore(info)` |  | Parses an engine info string to extract a centipawn or mate score. |
| 44-72 | `analyzePosition(moveIndex)` |  | Analyzes a chess position at a specific move index using the engine. |
| 74-184 | `analyzeGame()` |  | Analyzes a full game move by move, displaying scores and best moves. |

## puzzles.html

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 335-335 | `complete(r)` |  | Loads puzzles from a file response into the application. |
| 336-336 | `error(err)` |  | Displays an error message if puzzle file loading fails. |
| 341-359 | `loadPuzzles(rows, filename)` |  | Parses puzzle data from rows, validating FENs and storing them. |
| 362-383 | `buildSidebar()` |  | Builds the sidebar list of puzzles, allowing navigation to each. |
| 373-373 | `item.onclick()` | buildSidebar | Navigates to a specific puzzle when its list item is clicked. |
| 393-412 | `goTo(index)` |  | Navigates to a specific puzzle, updating the board and UI. |
| 415-439 | `initPuzzle(fen, turn)` |  | Initializes a puzzle, setting up the board and move tree. |
| 442-473 | `resetPosition()` |  | Resets the board and move tree to the puzzle's starting position. |
| 476-481 | `makeNode(parent, san, fen, moveNumber, isBlack)` |  | Creates a new node in the move tree for a specific position. |
| 484-490 | `childMeta(parentFen)` |  | Determines the move number and color for a child node. |
| 492-504 | `addMoveNode(san, newFen)` |  | Adds a move to the current node, creating a new node if needed. |
| 507-512 | `onDragStart(source, piece)` |  | Validates a drag start, preventing illegal moves or moves in solved mode. |
| 514-525 | `onDrop(source, target)` |  | Processes a drop, making a move and updating the board and move table. |
| 527-527 | `onSnapEnd()` |  | Updates the board position after a snap end event. |
| 530-555 | `clickNode(nodeId)` |  | Navigates to a specific move node in the move table. |
| 558-576 | `renderMoveTable()` |  | Renders the move table, including main line and variations. |
| 567-570 | `el.onclick(e)` | renderMoveTable | Handles clicks on move table items to navigate to specific nodes. |
| 580-604 | `renderMainLine(parentNode)` |  | Renders the main line of moves with variation branches. |
| 607-634 | `renderVariationBranch(startNode)` |  | Renders a variation branch of moves in the move table. |
| 637-664 | `updateStatus()` |  | Updates the status display, showing turn, checkmate, or draw status. |
| 667-667 | `highlightSquare(sq, type)` |  | Highlights a specific square on the board with a given type. |
| 668-668 | `removeHighlights()` |  | Removes all highlights from the board squares. |
| 671-683 | `initStockfish()` |  | Initializes the Stockfish engine worker and resolves when ready. |
| 676-679 | `sfWorker.onmessage(e)` | initStockfish | Handles messages from the Stockfish worker, signaling readiness. |
| 680-680 | `sfWorker.onerror(e)` | initStockfish | Handles errors from the Stockfish worker. |
| 685-713 | `runSF(fen, depth, onResult)` |  | Runs a Stockfish analysis, updating the UI with scores and PVs. |
| 688-709 | `sfWorker.onmessage(e)` | runSF | Handles Stockfish worker messages, extracting scores and PVs for analysis. |
| 716-728 | `pvUciToSan(fen, pvUci)` |  | Converts a list of UCI moves to SAN notation. |
| 731-741 | `runEval()` |  | Runs an evaluation on the current position and updates the UI. |
| 743-763 | `renderEval(score, pvUci, depth, fen)` |  | Renders the evaluation score, depth, and best move in the UI. |
| 765-776 | `resetEvalDisplay()` |  | Resets the evaluation display to its default state. |
| 779-816 | `addVariation()` |  | Adds a variation to the puzzle by analyzing the current position. |
| 819-829 | `populateSolved(fromFen, sanMoves)` |  | Populates the solved variation display with a list of moves. |
| 831-873 | `renderSolved()` |  | Renders the solved variation moves in the UI. |
| 853-868 | `el.onclick(e)` | renderSolved | Handles clicks on solved variation moves to navigate to them. |
| 875-881 | `highlightSolvedMove(fromFen, san)` |  | Highlights the from and to squares of a solved move. |
| 883-886 | `clearSolved()` |  | Clears the solved variation display and state. |
| 889-903 | `solveThis()` |  | Solves the puzzle by analyzing the starting position and displaying the solution. |
| 906-910 | `unregisterSubtree(node)` |  | Recursively removes a node and its children from the move tree map. |
| 912-960 | `clearVariation()` |  | Clears the most recent variation from the move tree. |
| 914-917 | `flash(text)` | clearVariation | Temporarily changes a button's text and reverts it after a delay. |
| 963-975 | `copyFen()` |  | Copies the current FEN to the clipboard and shows a confirmation. |
| 978-1013 | `updateLichessLinks()` |  | Updates Lichess analysis links for the original and current positions. |
| 1016-1023 | `navMainTo(node)` |  | Navigates to a specific node in the main move tree. |
| 1025-1034 | `navSolvedTo(idx)` |  | Navigates to a specific index in the solved variation line. |
| 1062-1064 | `escapeHtml(s)` |  | Escapes HTML special characters in a string. |

## server.js

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 61-65 | `tags(url, timeoutMs)` |  | Fetches available models from an Ollama API endpoint. |
| 70-94 | `ollamaBackend()` |  | Initializes the Ollama backend, selecting a model and URL. |
| 72-80 | `pick(url, models, preferred)` | ollamaBackend | Selects an Ollama model based on environment variables and preferences. |
| 75-75 | `bySize(l)` | pick | Sorts a list of models by size in descending order. |
| 96-118 | `ollamaChat(messages)` |  | Sends a chat request to the Ollama API and returns the response. |
| 120-127 | `readJson(req)` |  | Reads and parses JSON data from an HTTP request stream. |
| 129-162 | `handleLocalAi(req, res, route)` |  | Handles local AI requests, routing to Ollama or OpenAI as needed. |
| 130-133 | `send(code, obj)` | handleLocalAi | Sends a JSON response with a specific status code. |
| 142-142 | `setHeader()` | handleLocalAi | Shim function to ignore header setting in a mock response. |
| 142-142 | `end()` | handleLocalAi | Shim function to end the response in a mock response. |
| 143-143 | `status(c)` | handleLocalAi | Shim function to set the status code in a mock response. |
| 144-144 | `json(o)` | handleLocalAi | Shim function to send a JSON response in a mock response. |

## sort_pgn_by_annotation.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 15-67 | `find_first_annotation(pgn_line)` |  | Finds the first inaccuracy and mistake move numbers in a PGN line. |
| 70-96 | `sort_pgn_file(filename)` |  | Sorts PGN games by the move number of their first annotation. |
| 99-122 | `main()` |  | Main function to sort a PGN file and print the results. |

## stockfish_add_variation.py

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 26-50 | `find_stockfish()` |  | Finds the Stockfish executable in common system locations. |
| 53-73 | `parse_move_location(move_str)` |  | Parses a move location string to extract move number and color. |
| 76-113 | `get_position_at_move(game, move_number, is_black_move)` |  | Gets the board position and node for a specific move in a game. |
| 116-155 | `analyze_position(board, engine, num_lines, depth)` |  | Analyzes a position with Stockfish, returning top moves and scores. |
| 158-192 | `format_variation_line(board, pv, move_number, is_black_move)` |  | Formats a variation line as PGN text. |
| 195-286 | `add_variations_to_pgn(pgn_string, move_location, num_lines, depth, st...)` |  | Adds Stockfish variations to a PGN at a specified move. |
| 289-302 | `clean_pgn_format(pgn_string)` |  | Cleans PGN format by removing redundant black move numbers. |
| 305-369 | `main()` |  | Main function to add Stockfish variations to a PGN. |

## textReformatter.html

| Lines | Function | Inside | What it does |
|---|---|---|---|
| 184-193 | `reformat()` |  | Reformats text from the input area and updates the output panel. |
| 195-222 | `formatText(text)` |  | Formats text with bold, lists, and headers, escaping HTML. |
| 224-228 | `updateStats(text)` |  | Updates the character and word count statistics for the text. |
| 230-238 | `pasteFromClipboard()` |  | Pastes text from the clipboard into the input area. |
| 240-247 | `copyFormatted()` |  | Copies the plain text from the input area to the clipboard. |
| 249-257 | `copyOneLine()` |  | Copies the text as a single line to the clipboard. |
| 259-263 | `clearAll()` |  | Clears the input area and output panel. |
| 265-270 | `flash(btnClass, msg)` |  | Temporarily changes a button's text and reverts it after a delay. |
| 274-279 | `changeFontSize(delta)` |  | Changes the font size of the input and output panels. |
| 283-288 | `addToClipboardHistory(text)` |  | Adds a text item to the clipboard history. |
| 290-301 | `renderClipboardHistory()` |  | Renders the clipboard history items in the UI. |
| 303-315 | `reCopy(index)` |  | Copies a specific item from the clipboard history to the clipboard. |
| 325-330 | `generateCodeVerifier()` |  | Generates a random code verifier for OAuth. |
| 332-338 | `generateCodeChallenge(verifier)` |  | Generates a code challenge from a verifier using SHA-256. |
| 340-346 | `fetchAppKey()` |  | Fetches the Dropbox app key from the server. |
| 348-352 | `setStatus(msg)` |  | Updates the Dropbox status message in the UI. |
| 354-358 | `updateBtn()` |  | Updates the Dropbox button text and style based on access token. |
| 360-385 | `loadFromDropbox()` |  | Loads a file from Dropbox and updates the input area. |
| 387-406 | `window.handleDropboxClick()` |  | Handles Dropbox sign-in or file loading based on access token. |
| 408-418 | `window.handleDropboxRightClick(e)` |  | Revokes the Dropbox access token on right-click. |
