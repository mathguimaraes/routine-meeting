<div align="center">

<img src="icon.png" width="128" height="128" alt="Routine Meeting icon">

# Routine Meeting

**会議は起きる。メモを取るのはあなたの仕事じゃない。**

[ウェブサイト](https://mathguimaraes.github.io/routine-meeting/ja/) · [macOS版をダウンロード](https://github.com/mathguimaraes/routine-meeting/releases/latest) · Apple Silicon · macOS 14.2+

[![en](https://img.shields.io/badge/lang-en-red.svg)](README.md)
[![es](https://img.shields.io/badge/lang-es-yellow.svg)](README.es.md)
[![pt--br](https://img.shields.io/badge/lang-pt--br-green.svg)](README.pt-BR.md)
[![ja](https://img.shields.io/badge/lang-ja-blue.svg)](README.ja.md)
[![de](https://img.shields.io/badge/lang-de-orange.svg)](README.de.md)
[![fr](https://img.shields.io/badge/lang-fr-lightgrey.svg)](README.fr.md)
[![ko](https://img.shields.io/badge/lang-ko-blueviolet.svg)](README.ko.md)
[![zh--cn](https://img.shields.io/badge/lang-zh--cn-critical.svg)](README.zh-CN.md)

</div>

---

## 課題

通話に参加して、話が面白くなってきた瞬間に選択を迫られる。集中して聞くか、メモを取るか。会議の冒頭を、メモアプリを探している間に逃してしまう。録音ボタンを押し忘れる。金曜日になる頃には、6件分の会議で決まった判断やタスクが、自分の記憶の中にしか残っていない。

多くの録音ツールはこれを悪化させる。開始ボタンを自分で押す必要があり、生の音声をどこかのサーバーに送りつけ、しかも半分は自分の声と他人の声すら区別できない。

## Routine Meetingがすること

Routine Meetingはメニューバーに静かに常駐し、頼まなくても全部やってくれる。

- **会議を察知する — *どんな*アプリでも。** Zoom/Meet/Teamsのような対応アプリが決まっているタイプの統合ではなく、実際の会話特有のマイク＋システム音声のパターンを検知している。だからGoogle Meet、Zoom、Microsoft Teams、Webex、Slackハドル、Discord、FaceTime、WhatsApp通話、あるいはMac経由の電話でも同じように動く — 双方向の音声さえあれば、アプリごとの設定は不要。1.14以降は、録音を始める前に小さな確認が表示される（「録音」をタップするまで何も録音されない）。設定のスイッチで確認を切ると、自動で録音を始める。
- **すべてMac上で文字起こし。** Parakeet v3（[FluidAudio](https://github.com/FluidInference/FluidAudio)経由）が1時間の会議を数分で文字起こしし、[WhisperKit](https://github.com/argmaxinc/WhisperKit)も選択肢として使える。音声が端末の外に出ることはない。
- **どのアプリでも音声入力（ベータ）。** Fnキーを押して話し、離すと、Mac上で文字起こしされカーソル位置に貼り付けられる。
- **自分の発言と他人の発言を区別する。** マイクとシステム音声を別々にキャプチャするため、要約が正しい人物に紐づけられる。
- **文字起こしを実用的な形に変換する** — タイトル、箇条書きの要約、アクションアイテム。

AIレイヤーには自分の[Gemini APIキー](https://aistudio.google.com/apikey)を使う（無料枠で個人利用は十分カバーできる）— もしくはキーを一切使わず、ローカルモデルをデバイス上で動かすこともできる。

## この設計になっている理由

- **設計思想としてアプリ非依存。** 多くの会議録音ツールは、各アプリのSDKに個別に統合しているため、対応する大手アプリ数個としか使えない。Routine Meetingはシステム音声のレベルでキャプチャするため、Mac上で音を出すアプリなら何でも対象になる。チームやクライアント、家族がどのアプリを標準にしていても関係ない。
- **ローカルファースト。** APIキーを追加するかどうかにかかわらず、録音と文字起こしはMac上で行われる。端末の外に出る可能性があるのはテキストの文字起こしだけで、しかもクラウド要約をオンにした場合のみ。
- **アカウント不要、サブスクリプション不要。** SaaSのラッパーではなくネイティブアプリ。DMGはあなたのもの、データもあなたのもの。
- **実際の会議のあり方に合わせて作られている。** 誤検知（音楽や偶然のボイスメッセージ）が幽霊録音にならず、通話中にマイクが落ちても文字起こしの半分が静かに失われることもない。

## Routine Meetingが違う理由

多くの会議アシスタントは、目に見えるボット（Fireflies、Otter）を使うにせよ、「ボットレス」なキャプチャ（Fellow、Fathom）を使うにせよ、結局は録音と文字起こしを処理のためにサーバーへ送っている。Routine Meetingはアプローチが違う。すべてがMac上で完結する。

- **デバイスの外に何も出ない。** 録音と文字起こしは完全にデバイス上で行われる。これは「ボットレス」を謳うツールと比べても同じで、ボットレスとは単に通話に目に見える参加者が加わらないという意味であって、データがローカルに留まるという意味ではない。クラウドAI要約を明示的に有効にしない限り、Routine Meetingは何もアップロードしない。
- **あらゆるアプリで自動的に動作。** Routine Meetingは、参加者として通話に加わったり特定アプリのAPIに接続したりするのではなく、実際の会話特有のマイク＋システム音声のパターンを検知して会議を判定する。つまりGoogle Meet、Zoom、Teams、Webex、Slackハドル、Discord、FaceTime、あるいはMac経由の電話も、すべて同じように、アプリごとの設定なしで動作する。
- **自分のキーを使うか、クラウドを完全にスキップするか。** AI要約は自分のGemini APIキーを使う（無料枠で個人利用は十分）か、キーなし・クラウド呼び出しなしで完全にローカルなモデルを動かすこともできる。
- **AIアプリと接続できる（任意）。** 設定でClaude Desktop、Claude Code、Codexなどを一つずつオンにして、会議について質問できる。Mac上で動作し、オンにするまではどのアプリに対してもオフのまま。
- **アカウント不要、サブスクリプション不要。** Routine Meetingは無料で、登録も一切求めない。

### まだできないこと

正直に言うと、Routine Meetingは資金調達を受けたプラットフォームではなく、個人が一人で作っているmacOSアプリだ。Fireflies、Fellowなどの類似ツールが提供していて、Routine Meetingが提供していないものがいくつかある。

- チームでの共有や共有ナレッジベース（ノートはMac内に保存されます。自分の会議を横断するキーワード検索は搭載済み）
- CRM、Slack、採用管理ツール、ダイヤラーとの連携
- エンタープライズ向けコンプライアンス認証（SOC 2、HIPAA、GDPR）
- WindowsやモバイルOSのサポート

今すぐこれらが必要なら、FirefliesやFellowのようなプラットフォームの方が適しているだろう。特にこうした認証が重要になる規制業界ではなおさらだ。逆に、Macから何も出ていかず、ボットもクラウドアカウントも不要なものを求めているなら、Routine Meetingが埋めるのはまさにそのギャップだ。

## インストール

1. [Releases](https://github.com/mathguimaraes/routine-meeting/releases/latest)から最新の`RoutineMeeting.dmg`をダウンロードする。
2. DMGを開き、**Routine Meeting**を**アプリケーション**フォルダにドラッグする。
3. 起動する。短いセットアップガイドが各権限について説明し（なぜ必要か）、その後システムのプロンプト（マイク、画面収録、ログイン時に起動、アクセシビリティ、通知）が表示され、Geminiキーの追加かオンデバイスモードのスキップを選べる。画面収録のステップは他の参加者の音声をキャプチャするためのもので、紫色の録画インジケーターが表示されるが、これは想定通りかつ必要なもの。
4. このガイドはメニューバーアイコン → **セットアップガイド…**からいつでも再実行できる。

文字起こし済みの録音は7日を過ぎると自動的に削除される（文字起こしと要約は永久に保存される）— 設定 → ストレージから設定変更でき、手動の「今すぐ空き容量を確保」ボタンもある。

Routine Meetingは自動的にアップデートを確認し（[Sparkle](https://sparkle-project.org)経由）、新しいバージョンが利用可能になるとアプリ内で通知する。

## プライバシー

音声と文字起こしはMac上に留まる。クラウドAIプロバイダーを有効にしない限り、何も外部に送信されない。有効にした場合でも、外部に出るのは文字起こしのテキストのみで、生の音声が出ることはない。 自分でAIアプリを接続した場合（設定 → AIアプリと接続）、そのアプリは尋ねた会議の内容を読み取れる。Routine Meetingは何も送信せず、そのテキストの扱いにはそのアプリ自身のプライバシーポリシーが適用される。

このアプリはまた、1日1回匿名のpingを送信する（会議の内容、名前、メールアドレスを含まないランダムなID）。これによりおおよその利用状況を把握できる。デフォルトでオンになっているが、設定 → プライバシーからいつでもオフにでき、それ以外の動作は変わらない。

## フィードバック・不具合報告

アプリ内のメニューバーアイコン → **フィードバックを送信…**、またはここで[Issue](https://github.com/mathguimaraes/routine-meeting/issues)を開いてください。
