// ooda-software Web Mirror — Rail, Hero Showcase, Icon Grid & 2-Column Product Detail Page
(function () {
  const PKGS = [{"name":"ooda","lane":"Security & Mesh","tagline":"openOODA flagship CLI \u2014 in-process verbs, live posture, and tool drivers","intents":"build,test,verify,package,fleet,inspect,cards","verbs":"about,status,doctor,shield,privacy,cap,check,audit,theme,sandbox,verify,sign,sbom,attest,semver,history,elf,nm,readelf,task,make,format,frame,software,infer,install,in,reinstall,rei,update,up,upgrade,remove,rm,uninstall,erase,outdated,check-update,list,ls,search,se,info,show,pm,pkg,sync,hat,dbg,trace,replay,law,prove,env,std,falsify,build,build-deed,det,run,test,clean,fmt,init,qa,context,fix,spec,cards,ooda,layers,rules,ui,security,defense,shell-init,start,feedback,version,help","caps":["FsRead","FsWrite","Process","Env","Time","Alloc","Thread"],"linux":true,"win64":true},{"name":"ooda-2d","lane":"Games","tagline":"Pure-.oo 2D graphics, SDF/vector, sprite, tilemap, and simulation engine for openOODA DE, ooda-frame, and games","intents":"2d,graphics,sdf,vector,sprite,tilemap,ecs,physics,render,procgen,netcode,replay","verbs":"ecs,physics,render,procgen,netlock,mind,edit,verify-replay,asset-pack,about","caps":["FsRead","FsWrite","Process","Env"],"linux":false,"win64":false},{"name":"ooda-3d","lane":"Games","tagline":"Deterministic 3D software rasterizer, voxel and 6-DoF simulation, procgen, rollback netcode and asset packing engine","intents":"3d,rasterizer,voxel,6dof,ecs,physics,render,procgen,netcode,replay,assets","verbs":"ecs,physics,render,render-deed,procgen,netlock,mind,edit,verify-replay,asset-pack,about","caps":["FsRead","FsWrite","Process","Env"],"linux":false,"win64":false},{"name":"ooda-arcade","lane":"Games","tagline":"2D/2.5D action platformer, metroidvania and rollback fighter powered by ooda-interface/ooda-engine","intents":"arcade,metroidvania,fighter,procgen,rollback,platformer,training,replay","verbs":"metroidvania,fighter,procgen-lab,training,replay,about","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":true},{"name":"ooda-archive","lane":"System & Dev","tagline":"Deterministic reproducible archive builder, compressor, ZipSlip-safe extractor, and structured binary pack suite","intents":"archive,tar,zip,unzip,zstd,pack,cbor,protobuf,parquet,arrow,system","verbs":"tar,zip,unzip,zstd,archive,pack,cpio,ar,gzip,cbor-decode,cbor-encode,proto-inspect,parquet-info,arrow-info,status,verify,inspect,personas,about","caps":["FsRead","FsWrite","Process","Env","Time","Rand"],"linux":true,"win64":true},{"name":"ooda-authority","lane":"Security & Mesh","tagline":"Seat sessions, capability policy, admin elevation, federated identity, and consent governance","intents":"authority,auth,login,session,policy,elevation,identity,consent,multicall","verbs":"ooda-authd,ooda-session,ooda-policy,ooda-do,ooda-identity,ooda-consent,auth,login,session,policy,identity,authn,consent,tokens,keys,state,attest,vault,hotpatch,warrant,quorum,lockscreen,status,verify,inspect,export,theme,about","caps":["Process","FsRead","FsWrite","Env"],"linux":true,"win64":true},{"name":"ooda-bridge","lane":"System & Dev","tagline":"Model Context Protocol server and crash-diagnosis fold engine","intents":"mcp,bridge,gateway,fold,runner,tools,agents,connect","verbs":"serve,tools,list,schema,call,agents,run,fold,bindgen,connect,about","caps":["FsRead","FsWrite","Process","Env","Tcp"],"linux":true,"win64":true},{"name":"ooda-browser","lane":"Apps","tagline":"Capability-secured document browser with a COSMIC Wayland window for local files and http or https pages","intents":"browser,web,docs,fetch,open,gui,tui,preview","verbs":"open,fetch,webapp,plugins,theme,theme-sync,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Tcp","Process","Env","Ffi"],"linux":true,"win64":true},{"name":"ooda-bus","lane":"System & Dev","tagline":"System-wide IPC message broker connecting system daemons, devices, and agents","intents":"mcp,ipc,sysbus,bus,message-broker","verbs":"power,log,audio,ipc,ipc-tunnel,flight-queue,wakelock,sensor,rfkill,haptic,thermal,print,av-graph,media-graph,devctl,fabric,status,verify,inspect,about","caps":["Process","Bind","Tcp","FsRead","FsWrite"],"linux":true,"win64":true},{"name":"ooda-calculator","lane":"Apps","tagline":"Exact decimal calculator with native Wayland GUI: eval, hex/bits, unit converter, and stats","intents":"calc,math,eval,hex,bits,stats,convert,units,gui","verbs":"eval,hex,bits,stats,convert,feedback,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":true},{"name":"ooda-calendar","lane":"Apps","tagline":"Native Wayland Month/Week/Agenda Calendar with .oot persistence and personal-cloud sync","intents":"calendar,schedule,events,agenda,month,date,sync,gui","verbs":"month,agenda,add,sync,serve,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-camera","lane":"Security & Mesh","tagline":"COSMIC Wayland Camera app with Photo/Video/QR modes, automatic EXIF/GPS scrub, ISP pipeline, and Feedback","intents":"camera,photo,video,qr,isp,exif,privacy,capture,gui","verbs":"photo,video,qr,isp,exif-redact,frames,export,capture,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Frame","Ffi"],"linux":true,"win64":true},{"name":"ooda-capella","lane":"Games","tagline":"Capella Sortie - pixel-art FreeSpace 2 nebula dogfight flying toy, pure openOODA","intents":"space,combat,nebula,pixel-art,raymarch,flight,hud,dogfight","verbs":"play,shots,soak,about,help,version","caps":["FsWrite","Fs","Process","Env","Ffi","Time","Thread"],"linux":true,"win64":true},{"name":"ooda-chat","lane":"Apps","tagline":"Capability-gated chat client with room ring, sealed messages, and mail persona","intents":"chat,im,rooms,messages,mail,tui","verbs":"chat,mail,log,post,theme,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":true},{"name":"ooda-clock","lane":"Apps","tagline":"Native Wayland Clock, Alarms, Stopwatch, and Timer with personal-cloud sync","intents":"clock,time,alarm,stopwatch,timer,world,timezone,sync,gui","verbs":"world,alarm,stopwatch,timer,sync,serve,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-code","lane":"System & Dev","tagline":"BYOK coding agent TUI with vault-sealed keys and multicall personas","intents":"code,agent,byok,tui,editor,providers,swarm","verbs":"ooda-code,ocode,providers,keys,agents,swarm,rewind,share,exec,plugins,theme,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Net","Ffi","Time"],"linux":true,"win64":true},{"name":"ooda-commander","lane":"Apps","tagline":"Deterministic RTS, factory automation, and board strategy suite","intents":"rts,factory,board,chess,go,hex,naval,replay,skirmish,campaign,lockstep,fog-of-war","verbs":"rts,factory,board,campaign,skirmish,replay,about,status,verify,inspect,theme","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":true},{"name":"ooda-compositor","lane":"Apps","tagline":"Pure native VMO tiling and floating compositor with live capability border badges","intents":"compositor,vmo,input-lane,tiling,floating,framecap,multicall,system","verbs":"serve,compose,desktop,display,input,dmabuf,stream,win-stream,oov-rec,gesture,autorotate,inspect,status,verify,theme,state,personas,feedback,about","caps":["Process","FsRead","FsWrite","Env","Bind","Fs","Ffi","Gpu"],"linux":true,"win64":true},{"name":"ooda-connect","lane":"Security & Mesh","tagline":"Unified forward-secret OOH2 ssh/scp/sftp, OOM2 mesh/relay/dns/quorum, service connector, and OOCAP1 ownership tool","intents":"connect,ssh,scp,sftp,mesh,relay,dns,quorum,tunnel,oocap","verbs":"ssh,scp,sftp,mesh,relay,dns,tunnel,keygen,call,pipe,services,routes,register,own,grant,revoke,stat,verify-own,seal,unseal,invite,join,infer,serve,daemon,probe,status,verify,inspect,state,netlock,media-relay,vnic,win-stream,theme,about","caps":["FsRead","FsWrite","Tcp","Bind","Process","Rand","Env"],"linux":true,"win64":true},{"name":"ooda-container","lane":"System & Dev","tagline":"Rootless containers, OCI tiers, compatibility realm (ooda-realm), deployment rollouts, provisioning, and cluster orchestration","intents":"multi-call,shortcut,container,sandbox,realm,ooda-realm,deploy,provision,build,infer,sched","verbs":"container,layout,runtime-probe,pkg-install,pkg-list,pkg-run,pkg-rm,run-app,box-status,box-start,box-stop,tui,sandbox,sbox,micro,bench,cap,landlock,seccomp,cgroup,cgroup-tree,limits,negatrust,policy,kev-contain,status,verify,inspect,export,theme,about,ooda-realm,realm,update,ooda-core,ooda-buildbox,ooda-inference,deploy,release,rollout,apply,approval,migrate,pxe,bmc,vm-fleet,state,build,infer,sched","caps":["Process","FsRead","FsWrite","Env","Time"],"linux":true,"win64":true},{"name":"ooda-dashboard","lane":"Apps","tagline":"Capability-bounded CLI, TUI, WebGPU WUI, Wayland GUI, and ooda-connect system dashboard","intents":"observe,telemetry,console,mesh,cards,control","verbs":"serve,snapshot,sse,connect,interact,tui,gui,status,verify,inspect,about,theme,console,feedback","caps":["Tcp","Bind","FsRead","FsWrite","Fs","Process","Env","Ffi","Rand","Time"],"linux":true,"win64":true},{"name":"ooda-data","lane":"System & Dev","tagline":"Consolidated data query, CSV, XML, template, codec, digest, grep, sort, diff, patch, and stream reader engine","intents":"data,jq,csv,xml,tmpl,base64,codec,sha256,hash,grep,sort,diff,patch,cat,less,tee,man,md,head,tail","verbs":"jq,csv,xml,tmpl,base64,codec,sha256,hash,grep,sort,diff,patch,cat,less,tee,man,md,head,tail,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Time","Rand"],"linux":true,"win64":true},{"name":"ooda-database","lane":"System & Dev","tagline":"Distributed database with embedded SQL engine and bounded key-value storage","intents":"database,distributed,shard,replication,quorum,db,sql","verbs":"status,verify,inspect,db-sec,theme,about,local,kv,btree,wal,sql,dump,queue","caps":["FsRead","FsWrite","Net","Process","Time","Rand"],"linux":true,"win64":true},{"name":"ooda-engine","lane":"Games","tagline":"Deterministic 2D/3D/Voxel/6-DoF simulation, procgen, rollback netcode, and AI engine","intents":"engine,ecs,physics,render,procgen,rollback,netcode,voxel,6dof,simulation,ai,replay","verbs":"ecs,physics,render,procgen,netlock,mind,edit,verify-replay,asset-pack,about","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":true},{"name":"ooda-files","lane":"Apps","tagline":"Dual-pane COSMIC Wayland GUI, TUI, loopback WUI, and capability-bounded file manager","intents":"files,file-manager,browse,ls,copy,move,remove,preview,bookmarks,gui,tui,wui","verbs":"list,ls,mkdir,cp,mv,rm,preview,bookmarks,open,remote,hydrate,evict,pin,unpin,wui,theme,state,inspect,status,verify,personas,about","caps":["Process","FsRead","FsWrite","Fs","Env","Rand","Ffi","Tcp","Bind"],"linux":true,"win64":true},{"name":"ooda-filesystem","lane":"Apps","tagline":"Unified capability filesystem, OOVFS-v2 CoW store, OODA-Pool NAS, directory discovery/sync, block/mount/fsck/fs ops, and CapReg64 ACL suite","intents":"vfs,dircap,path-resolution,capability-fs,oovfs2,pool,ls,find,tree,watch,sync,disk,df,du,mount,umount,fsck,luks2,acl","verbs":"mount,umount,ext4,tmpfs,overlay,pool,luks,crypt,iscsi,nfs,ooda-pool,ooda-share,pack-oovfs,inspect-oovfs,v2-mkfs,v2-put,v2-get,v2-ls,v2-inspect,v2-snap,v2-restore,v2-scrub,snapshot,ls,find,tree,path,watch,sync,file,df,du,disk,pool-plan,pool-verify,fsck,fs,acl,vfs-sec,status,verify,inspect,export,theme,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"linux":true,"win64":true},{"name":"ooda-firewall","lane":"Security & Mesh","tagline":"Stateful packet filtering, firewalld/nftables zones, IDS/canary/honeypot defense, and KEV shield","intents":"firewall,defense,nftables,ids,canary,honeypot,kev,network,boundary","verbs":"firewall,defense,status,verify,inspect,nft,boundary,tunnel,rproxy,ids,canary,honeypot,mutate,unmutate,mutate-verify,llm-tarpit,dram-check,mct-scrub,usb-guard,airgap,sidechannel,kev-sync,kev-audit,kev-shield,realm-policy,fw-sec,about","caps":["FsRead","FsWrite","Process","Env","Time","Net","Alloc"],"linux":true,"win64":true},{"name":"ooda-flasher","lane":"Apps","tagline":"Bootable ISO/raw USB and SD image flasher with SHA-256 + ML-DSA-65 verification and removable-device safety lock","intents":"usb,iso,raw,flasher,bootable,sd,media,checksum,tui,gui","verbs":"catalog,devices,checksum,fetch,flash,audit,restore,pack-iso,pack-esp,pack-live,install-ab,theme,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Tcp","Process","Env","Frame","Ffi"],"linux":true,"win64":true},{"name":"ooda-frame","lane":"Apps","tagline":"Universal low-token AI-morphed native viewport with pinnable .oot apps, 2D/3D panes, and GNOME HIG + TUI","intents":"ui,frame,viewport,gui,tui,2d,3d,calc,clock,calendar,screenshot,viewer,morph,pin","verbs":"run,render,morph,eval,conv,stats,pin,unpin,pins,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":false,"win64":false},{"name":"ooda-health","lane":"System & Dev","tagline":"Autonomous health watchdog, latency probes, telemetry metrics/spans, scrubbing, fencing, and proc ops","intents":"health,watchdog,telemetry,metrics,spans,probe,scrub,fence,proc","verbs":"health,probe,watchdog,oom,telemetry,metrics,spans,scrub,fence,state,ps,top,kill,proc,free,cpuinfo,lscpu,sysctl,worker,mpstat,sleep,throttle,time,timeout,status,verify,inspect,theme,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"linux":true,"win64":true},{"name":"ooda-inference","lane":"System & Dev","tagline":"Pure .oo local LLM/VLM inference daemon, OOVFS-v2 NVMe VMO streamer, and TPM2 attested runner","intents":"ai,inference,llm,vlm,gguf,safetensors,oovfs2,tpm2,stream,serve,mesh,load-balance","verbs":"serve,run,stream,pull,list,rm,ps,bench,worker,cluster,route,lb-test,models,ingest-media,status,verify,inspect,about","caps":["Process","Bind","Tcp","Fs","FsRead","FsWrite","Env","Gpu"],"linux":true,"win64":true},{"name":"ooda-install","lane":"Security & Mesh","tagline":"Pure-.oo openOODA bootstrap installer, SHA-256 verifier, and capability card cacher","intents":"install,bootstrap,sha256,verify,cards,cli","verbs":"install,about,selftest-sha","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":false},{"name":"ooda-interface","lane":"Apps","tagline":"Unified declarative and immediate-mode 4-surface UI and accessibility toolkit","intents":"ui,interface,gui,tui,wui,layout,theme,a11y,surface","verbs":"render,layout,theme,surface,a11y,inspect,bench,export-frame,standard,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-island","lane":"Games","tagline":"Deterministic 2.5D Sprite-Stacking Pixel-Art Island Diorama Explorer & Sandbox","intents":"pixelart,diorama,sandbox,sprite-stack,island,2.5d,explorer","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"linux":true,"win64":true},{"name":"ooda-language","lane":"System & Dev","tagline":"Capability-scoped Language Server Protocol & Agent Code Intelligence CLI for .oo and .oot","intents":"lsp,check,symbols,hover,definition,references,search,shape,outline","verbs":"serve,check,symbols,hover,def,search-std,refs,shape,outline,about","caps":["FsRead","FsWrite","Process","Env","CompilerRead"],"linux":true,"win64":true},{"name":"ooda-media","lane":"Apps","tagline":"Unified Music and Video COSMIC Wayland player with .oot library, codecs, personal-cloud sync, and Feedback","intents":"media,music,video,playlist,sync,gui,transcode,probe","verbs":"library,playlist,sync,serve,probe,hw-probe,audio-sync,transcode,theme,status,verify,inspect,about,feedback","caps":["FsRead","FsWrite","Fs","Process","Env","Frame","Ffi"],"linux":true,"win64":true},{"name":"ooda-network","lane":"Security & Mesh","tagline":"Unified network daemon, interface/routing/socket/DNS CLI tools, and PCAP inspector","intents":"network,daemon,cli,pcap,tcpdump,ip,ping,ss,dns,routing","verbs":"status,verify,inspect,export,probe,dhcp,ip,ping,ss,dns,dig,host,arp,route,traceroute,netcat,mtr,sock,whois,wg,vpn,pcap,tcpdump,capture,summary,packets,flows,wifi,bluetooth,mdns,ntp,slaac,doh,bgp,ospf,vrrp,bond,vlan,bridge,vswitch,about","caps":["Process","Bind","Tcp","Udp","FsRead","FsWrite","Env"],"linux":true,"win64":true},{"name":"ooda-notepad","lane":"Apps","tagline":"openOODA Notepad GUI, terminal text/code buffer editor, and interactive fuzzy finder","intents":"editor,text,notepad,notes,edit,vim,nano,fzf,fuzzy-finder,gui,tui","verbs":"notepad,edit,vim,nano,fzf,view,insert,replace,delete-lines,theme,status,verify,inspect,about","caps":["Process","FsRead","FsWrite","Fs","Env","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-office","lane":"Apps","tagline":"Rich document editor with page model and sheet, deck, notes, and pdf personas","intents":"docs,editor,text,pages,sheet,deck,notes,pdf,convert,tui","verbs":"open,save,convert,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":true},{"name":"ooda-os","lane":"Security & Mesh","tagline":"OS lifecycle manager for openOODA: install, verify, repair, A/B slot switching, and rollback","intents":"os,install,verify,repair,switch-slot,rollback,upgrade,tui,gpt,fleet","verbs":"status,verify,plan,apply,install,upgrade,repair,switch-slot,rollback,commit,gen-gpt,tui,gui,setup,first-user,channel,resolve,fleet,about","caps":["FsRead","FsWrite","Process","Env","Time"],"linux":true,"win64":true},{"name":"ooda-package","lane":"System & Dev","tagline":"Cryptographically verified openOODA package manager","intents":"install,update,remove,search,audit,lock,publish","verbs":"install,update,remove,outdated,list,info,search,snapshot,audit,bot,about","caps":["FsRead","FsWrite","Net","Process","Env","Ffi","Time"],"linux":true,"win64":true},{"name":"ooda-panel","lane":"Apps","tagline":"Native desktop status bar, configurable layout studio, launcher, notifications, OSD, and Wayland shell panel","intents":"panel,status-bar,tray,clock,launcher,wayland,capabilities,system","verbs":"bar,gui,tui,daemon,ctl,reload,config,launcher,supermenu,cheatsheet,notify,osd,idle,osk,quicktile,telephony-hud,theme,setup,service,doctor,status,verify,inspect,feedback,about","caps":["Process","FsRead","FsWrite","Fs","Env","Bind","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-passwords","lane":"Security & Mesh","tagline":"Sealed password vault, TOTP generator, and personal-cloud sync for openOODA","intents":"passwords,vault,secrets,totp,otp,auth,audit,sync,gui","verbs":"audit,theme,sync,serve,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Frame","Ffi"],"linux":true,"win64":true},{"name":"ooda-photos","lane":"Apps","tagline":"Native Wayland Photos gallery and image viewer with personal-cloud sync for openOODA","intents":"photos,images,gallery,viewer,draw,export,probe,sync,gui","verbs":"view,photos,draw,export,probe,theme,sync,serve,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Frame","Ffi"],"linux":true,"win64":true},{"name":"ooda-portal","lane":"Security & Mesh","tagline":"Live Capability Portal, Privacy HUD, OodaTunnel IPC broker, and isolated XDG gateway for openOODA","intents":"portal,privacy-hud,permissions,mic,camera,clipboard,a11y,wayland,mcp,system","verbs":"setup,doctor,daemon,mcp,grant,lease,revoke,policy,blackout,clip,capture,cast,usb-guard,a11y,dnd,app-gate,hud,prompt,tui,audit,portal-sec,status,verify,inspect,theme,feedback,about","caps":["FsRead","FsWrite","Fs","Env","Bind","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-remote","lane":"System & Dev","tagline":"Virtual machine manager UI over compute cells","intents":"vm,compute,cells,remote,monitor,tui","verbs":"monitor,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":true},{"name":"ooda-retro","lane":"Games","tagline":"Capability-jailed multi-system ROM & homebrew emulator powered by ooda-interface/ooda-engine","intents":"retro,emulator,rom,homebrew,rewind,netplay,crt,shader","verbs":"run,cores,save,load,rewind,netplay,verify,about","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":true},{"name":"ooda-screensaver","lane":"Apps","tagline":"Capability-secured 51-scene 8-bit ASCII screensaver, Wayland daemon, and session-lock engine","intents":"screensaver,idle,lock,wayland,ascii,dpms,daemon","verbs":"launch,preview,text,list,set,tui,lock,unlock,idle,daemon,status,inhibitors,timeout,config,doctor,service,setup,about","caps":["FsRead","FsWrite","Fs","Process","Bind","Time","Ffi","Arena","Gpu"],"linux":true,"win64":true},{"name":"ooda-screenshot","lane":"Apps","tagline":"Native Wayland Screenshot capture tool (Screen/Window/Region, timer delay) for openOODA","intents":"screenshot,capture,screen,window,region,ocr,color-picker,edit,gui","verbs":"capture,list,region,screen,window,edit,ocr,pick,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-settings","lane":"Security & Mesh","tagline":"Unified system control center for openOODA desktop, network, security, hardware, health, and AI","intents":"settings,control-center,display,audio,network,security,hardware,theme,ai","verbs":"load,save,theme,screensaver,software,package,profile,network,connect,firewall,security,portal,hardware,drivers,ops,storage,boot,health,ai,panel,compositor,terminal,state,wizard,fonts,tui-apps,inspect,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":true},{"name":"ooda-sign","lane":"Security & Mesh","tagline":"Signs software packages, install scripts, and releases with detached signatures","intents":"sign,verify,keygen,attest,sbom,cbom,audit,release","verbs":"sign,verify,keygen,token,ssl,dual-sign,dual-verify,dual-keygen,lms,quorum,cbom,attest,audit,history,trace,sbom,semver,status,inspect,about","caps":["FsRead","FsWrite","Process","Env","Time"],"linux":true,"win64":true},{"name":"ooda-software","lane":"Apps","tagline":"Desktop and CLI Software center with WebApp isolation, Bazaar/Flatpak blast-radius inspection, and sync","intents":"software,catalog,package,install,remove,upgrade,flatpak,webapp,blast-radius,sync","verbs":"search,info,install,remove,upgrade,sync,serve,games,flatpak,webapp,open,appimage,pkg,repo,updates,update-all,pin,unpin,hold,unhold,history,undo,rollback,arch,state,audit,catalog,theme,tui,gui,inspect,verify,install-desktop,packs,storage,win,lanes,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":true},{"name":"ooda-start","lane":"Apps","tagline":"Pure-OCap PID 1 init manager, CapStore, CapCreds, TriggerGraph, empty-CSpace run, CausalLog, and system ops","intents":"pid1,init,cspace,capstore,capcreds,bless-boot,triggers,causal-log,service,logs,power,cron,clock,watch","verbs":"init,poweroff,reboot,boot,service,status,supervise,verify,inspect,export,start,theme,spawn-sec,capstore,creds,triggers,run,analyze,bless-boot,causal-log,logs,log,power,shutdown,cron,clock,watch,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"linux":true,"win64":true},{"name":"ooda-strike","lane":"Games","tagline":"64-bit Q32.32 6-DoF space combat and capital-ship simulator","intents":"space,combat,sim,q32,6dof,cockpit,fleet,skirmish","verbs":"skirmish,fleet,sector-gen,cockpit,replay,about,status,verify,self-test","caps":["FsRead","FsWrite","Env"],"linux":true,"win64":true},{"name":"ooda-studio","lane":"Apps","tagline":"Pure-.oo IDE workbench with LSP panel and ooda-git-ui persona","intents":"ide,editor,lsp,workbench,git,tui","verbs":"ooda-studio,ooda-git-ui,inspect,render-project,record,theme,feedback,status,verify,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":true},{"name":"ooda-terminal","lane":"Apps","tagline":"Zero-trust native Wayland terminal with Paste-Guard, VT/OSC firewall, split panes/tabs, and graphics","intents":"terminal,shell,pty,vt500,tui,tabs,splits,graphics,osc133,gui","verbs":"run,pty-run,gui,tui-apps,theme-sync,theme,inspect,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":true},{"name":"ooda-theme","lane":"Apps","tagline":"Verifiable OKLCH theme engine (41+ presets, 73 tokens), Studio TUI, 14-target fan-out, and RGB policy","intents":"theme,palette,tokens,oklch,apca,cvd,tui,wallpaper,rgb,policy","verbs":"theme,studio,rgb,pack,switch,wallpaper,list,tokens,current,preview,apply,prove,generate,uri,rollback,drift,audit,export,set,border,mode,glyph,fonts-gen,status,verify,inspect,mcp,feedback,about","caps":["FsRead","FsWrite","Process","Env","Time","Ffi"],"linux":true,"win64":true},{"name":"ooda-vault","lane":"Security & Mesh","tagline":"TPM2/Shamir encrypted secret vault, cryptographic shredder, and PII/secret redactor","intents":"vault,secrets,tpm2,shamir,redact,pii,shred,hsm,attest","verbs":"vault,redact,get,put,list,rotate,shred,tpm-seal,tpm-attest,tpm-verify,scan,guard,taint,handle,subst,hsm-gen,hsm-sign,hsm-verify,hsm-blind-put,hsm-blind-get,hsm-lms-step,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Rand"],"linux":true,"win64":true},{"name":"ooda-verify","lane":"Security & Mesh","tagline":"Canonical 8-Hat Zero-Trust Capability-Attenuated OODA Verification & Debugger Host","intents":"verify,audit,debug,trace,replay,boundary,portability,falsify,shape","verbs":"status,verify,inspect,scan,receipt,boundary,portability,card-check,proof,falsify,graph,repro,live,reactive,theme,about,white,gray,blue,purple,green,black,red,yellow,cycle,dbg,trace,replay,mem-gate,seal-lint","caps":["FsRead","FsWrite","Env","Process"],"linux":true,"win64":true},{"name":"ooda-version","lane":"System & Dev","tagline":"Native pure-.oo Git-compatible object-store VCS with signed commits and smart-HTTP","intents":"vcs,git,version,commit,diff,log,branch,tag,clone,fetch,push","verbs":"git,status,verify,inspect,about,init,hash-object,cat-file,diff,add,commit,log,branch,tag,clone,fetch,push,verify-commit","caps":["FsRead","FsWrite","Net","Tcp","Process","Env","Time"],"linux":true,"win64":true},{"name":"ooda-voxel","lane":"Games","tagline":"Original 3D Voxel Sandbox, 144+ Hz Arena FPS & Co-op Raid Shooter","intents":"voxel,sandbox,arena,raid,pqc,fps,3d,world-gen","verbs":"play,sandbox,arena,raid,world-gen,edit,replay,feedback,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"linux":true,"win64":true},{"name":"ooda-web","lane":"System & Dev","tagline":"Unified capability-bounded HTTP/WebSocket/GraphQL/server/Admin UI/CDN/gateway CLI under explicit TcpCap, BindCap, FsReadCap, FsWriteCap, ProcessCap, TimeCap, and EnvCap.","intents":"openooda,system,NT,ooda-web,http,ws,gql,serve,gateway,cdn","verbs":"curl,wget,wget2,fetch,hpack,ws,gql,serve,gateway,cdn,status,verify,inspect,about,theme","caps":["Net","Tcp","Bind","FsRead","FsWrite","Process","Time","Env"],"linux":true,"win64":true}];
  const HUB = "https://github.com/openOODA/install/releases/download/hub";
  const CATS = [
    { id: "discover", label: "Discover" },
    { id: "Apps", label: "Apps" },
    { id: "Games", label: "Games" },
    { id: "Security & Mesh", label: "Security & Mesh" },
    { id: "System & Dev", label: "System & Dev" },
    { id: "packs", label: "Starter Packs", div: true }
  ];
  const PACKS = [
    { name: "Core Toolchain", desc: "Self-hosting compiler, zero-GC runtime, standard library, package manager & verifier.", cmd: "ooda-install --minimal", items: ["ooda", "ooda-compiler", "ooda-runtime", "ooda-language", "ooda-package", "ooda-verify"] },
    { name: "Desktop Suite", desc: "Essential native GUI apps for daily work: terminal, browser, files, notes, frame & media.", cmd: "ooda-install --pkg ooda-terminal ooda-browser ooda-files ooda-frame", items: ["ooda-terminal", "ooda-browser", "ooda-files", "ooda-frame", "ooda-notepad", "ooda-media"] },
    { name: "Stealth Mesh & Security", desc: "Zero-trust networking, encrypted vault, firewall, authority & fleet load balancer.", cmd: "ooda-install --pkg ooda-connect ooda-vault ooda-firewall ooda-inference", items: ["ooda-connect", "ooda-vault", "ooda-firewall", "ooda-authority", "ooda-inference"] },
    { name: "Arcade & Engine Pack", desc: "Pure-.oo 2D/3D engines and playable retro & platformer titles.", cmd: "ooda-install --pkg ooda-arcade ooda-retro ooda-voxel ooda-strike", items: ["ooda-arcade", "ooda-retro", "ooda-voxel", "ooda-strike", "ooda-2d", "ooda-3d"] }
  ];

  const byName = Object.create(null);
  for (let i = 0; i < PKGS.length; i++) byName[PKGS[i].name] = PKGS[i];

  let activeCat = "discover";
  let sortMode = "name";
  let query = "";
  let selectedPkg = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function capWeight(c) {
    if (c === "Ffi" || c === "Mmio" || c === "Dma" || c === "Raw") return 10;
    if (c === "Process" || c === "Bind" || c === "Net" || c === "Tcp" || c === "Udp") return 6;
    if (c === "FsWrite" || c === "Fs" || c === "Window" || c === "Gpu") return 4;
    return 2;
  }

  function blastRisk(caps) {
    let score = 0;
    for (let i = 0; i < caps.length; i++) score += capWeight(caps[i]);
    if (score >= 28) return { tier: "High", score: score, color: "var(--purple)" };
    if (score >= 16) return { tier: "Elevated", score: score, color: "var(--accent)" };
    if (score >= 8) return { tier: "Moderate", score: score, color: "var(--cyan)" };
    return { tier: "Low", score: score, color: "var(--green)" };
  }

  function monogram(name) {
    const clean = name.replace(/^ooda-/, "");
    const parts = clean.split("-");
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function laneTint(lane) {
    if (lane === "Apps") return { bg: "rgba(125,207,255,0.14)", fg: "var(--cyan)" };
    if (lane === "Games") return { bg: "rgba(187,154,247,0.16)", fg: "var(--purple)" };
    if (lane === "Security & Mesh") return { bg: "rgba(158,206,106,0.15)", fg: "var(--green)" };
    return { bg: "rgba(122,162,247,0.16)", fg: "var(--accent)" };
  }

  function filteredPkgs() {
    const q = query.trim().toLowerCase();
    const list = PKGS.filter(function (p) {
      if (activeCat !== "discover" && activeCat !== "packs" && p.lane !== activeCat) return false;
      if (!q) return true;
      const hay = (p.name + " " + p.tagline + " " + p.intents + " " + p.verbs + " " + p.caps.join(" ")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    list.sort(function (a, b) {
      if (sortMode === "risk_asc") return blastRisk(a.caps).score - blastRisk(b.caps).score || a.name.localeCompare(b.name);
      if (sortMode === "risk_desc") return blastRisk(b.caps).score - blastRisk(a.caps).score || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
    return list;
  }

  function renderRail() {
    const rail = document.getElementById("sw-rail");
    if (!rail) return;
    let html = "";
    for (let i = 0; i < CATS.length; i++) {
      const c = CATS[i];
      if (c.div) html += '<div class="sw-rail-div"></div>';
      let cnt = "";
      if (c.id === "discover") cnt = String(PKGS.length);
      else if (c.id === "packs") cnt = String(PACKS.length);
      else cnt = String(PKGS.filter(function (p) { return p.lane === c.id; }).length);
      html += '<button type="button" class="sw-rail-item' + (!selectedPkg && activeCat === c.id ? " on" : "") +
        '" data-cat="' + esc(c.id) + '"><span>' + esc(c.label) + '</span><span class="sw-rail-cnt">' + cnt + '</span></button>';
    }
    html += '<div class="sw-rail-foot">' + PKGS.length + ' OOCARD1 packages<br>Zero ambient authority</div>';
    rail.innerHTML = html;
    const btns = rail.querySelectorAll(".sw-rail-item");
    for (let i = 0; i < btns.length; i++) {
      btns[i].onclick = function () {
        selectedPkg = null;
        if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
        activeCat = this.getAttribute("data-cat");
        render();
      };
    }
  }

  function openPkg(name) {
    if (!byName[name]) return;
    selectedPkg = name;
    window.location.hash = "pkg=" + encodeURIComponent(name);
    render();
  }

  function copyText(txt, btn, resetLabel) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(function () {});
    }
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = resetLabel; }, 1400);
  }

  function renderPdp(main, p) {
    const tint = laneTint(p.lane);
    const risk = blastRisk(p.caps);
    const cmd = "ooda-install --pkg " + p.name;
    const dlLinux = p.linux ? '<a class="sw-dl-btn" href="' + HUB + '/' + esc(p.name) + '-linux-x86_64">Download Linux x86_64</a>' : "";
    const dlWin = p.win64 ? '<a class="sw-dl-btn" href="' + HUB + '/' + esc(p.name) + '-windows-x86_64.exe">Download Windows x64 (.exe)</a>' : "";
    const capsHtml = (p.caps.length ? p.caps : ["Zero-Cap"]).map(function (c) {
      const w = capWeight(c);
      const col = w >= 10 ? "var(--purple)" : (w >= 6 ? "var(--accent)" : (w >= 4 ? "var(--cyan)" : "var(--green)"));
      return '<span class="sw-cap" style="color:' + col + '">' + esc(c) + '</span>';
    }).join("");
    main.innerHTML =
      '<button type="button" class="sw-back" id="sw-back">&larr; Back to ' + esc(activeCat === "discover" ? "Discover" : activeCat) + '</button>' +
      '<div class="sw-pdp-grid">' +
        '<div class="sw-pdp-left">' +
          '<div class="sw-pdp-head">' +
            '<div class="sw-pdp-ico" style="background:' + tint.bg + ';color:' + tint.fg + '">' + esc(monogram(p.name)) + '</div>' +
            '<div><h2>' + esc(p.name) + '</h2><div class="sw-pdp-sub">' + esc(p.lane) + '</div></div>' +
          '</div>' +
          '<span class="sw-vpill">OOCARD1 Verified &middot; Pure .oo</span>' +
          '<button type="button" class="sw-cta" id="sw-pdp-copy" style="width:100%;">Copy Install Command</button>' +
          '<div class="sw-dl-stack">' + dlLinux + dlWin + '</div>' +
          '<div class="sw-cli-mini">$ ' + esc(cmd) + '</div>' +
        '</div>' +
        '<div class="sw-pdp-right">' +
          '<div class="sw-info-card"><h3>Description &amp; Overview</h3><p>' + esc(p.tagline) + '</p></div>' +
          '<div class="sw-info-card">' +
            '<h3>Declared Capabilities &amp; Blast Radius</h3>' +
            '<div class="sw-risk-row"><span class="sw-risk-pill" style="color:' + risk.color + ';border-color:' + risk.color + '">' +
              risk.tier + ' Risk (' + risk.score + ')</span><span class="sw-tile-sub">' + p.caps.length + ' explicit capability tokens</span></div>' +
            '<div class="sw-caps">' + capsHtml + '</div>' +
          '</div>' +
          '<div class="sw-info-card">' +
            '<h3>Additional Information</h3>' +
            '<div class="sw-spec-row">' +
              '<strong>Category:</strong> ' + esc(p.lane) + '<br>' +
              '<strong>Intents:</strong> ' + esc((p.intents || "—").split(",").join(", ")) + '<br>' +
              '<strong>Verbs:</strong> ' + esc((p.verbs || "—").split(",").join(", ")) + '<br>' +
              '<strong>Verification:</strong> 8-hat quorum + SHA-256 release hub' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.getElementById("sw-back").onclick = function () {
      selectedPkg = null;
      history.replaceState(null, "", window.location.pathname + window.location.search);
      render();
    };
    document.getElementById("sw-pdp-copy").onclick = function () { copyText(cmd, this, "Copy Install Command"); };
    const st = document.getElementById("sw-status-left");
    if (st) st.textContent = "Inspecting " + p.name + " · " + p.caps.length + " capability tokens";
  }

  function renderPacks(main) {
    let html = '<div class="sw-sec-title"><span>Curated Starter Packs (' + PACKS.length + ')</span></div><div class="sw-pack-grid">';
    for (let i = 0; i < PACKS.length; i++) {
      const pk = PACKS[i];
      const chips = pk.items.map(function (nm) {
        return '<button type="button" class="sw-cap" data-open="' + esc(nm) + '" style="cursor:pointer;">' + esc(nm) + '</button>';
      }).join("");
      html +=
        '<div class="sw-info-card" style="display:flex;flex-direction:column;gap:10px;justify-content:space-between;">' +
          '<div><h3 style="color:var(--cyan);">' + esc(pk.name) + '</h3><p style="font-size:0.84rem;color:var(--muted);">' + esc(pk.desc) + '</p></div>' +
          '<div class="sw-caps">' + chips + '</div>' +
          '<div class="sw-cli-mini">$ ' + esc(pk.cmd) + '</div>' +
          '<button type="button" class="sw-cta" data-pack-cmd="' + esc(pk.cmd) + '">Copy Pack Install</button>' +
        '</div>';
    }
    html += '</div>';
    main.innerHTML = html;
    const opens = main.querySelectorAll("[data-open]");
    for (let i = 0; i < opens.length; i++) opens[i].onclick = function () { openPkg(this.getAttribute("data-open")); };
    const copies = main.querySelectorAll("[data-pack-cmd]");
    for (let i = 0; i < copies.length; i++) copies[i].onclick = function () { copyText(this.getAttribute("data-pack-cmd"), this, "Copy Pack Install"); };
    const st = document.getElementById("sw-status-left");
    if (st) st.textContent = "Showing " + PACKS.length + " curated starter packs";
  }

  function renderBrowse(main) {
    const list = filteredPkgs();
    const showHero = activeCat === "discover" && query.trim() === "" && list.length > 0;
    const feat = byName["ooda-frame"] || byName["ooda-browser"] || list[0];
    let html = "";
    if (showHero && feat) {
      const ft = laneTint(feat.lane);
      html +=
        '<div class="sw-hero">' +
          '<div class="sw-hero-l">' +
            '<div class="sw-hero-tile" style="background:' + ft.bg + ';color:' + ft.fg + '">' + esc(monogram(feat.name)) + '</div>' +
            '<div>' +
              '<span class="sw-feat-pill">FEATURED &middot; ' + esc(feat.lane.toUpperCase()) + '</span>' +
              '<h2>' + esc(feat.name) + '</h2>' +
              '<p>' + esc(feat.tagline) + '</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="sw-cta" id="sw-hero-cta">View Details</button>' +
        '</div>';
    }
    const title = query.trim() ? ("Search: '" + query.trim() + "' (" + list.length + ")")
      : (activeCat === "discover" ? "Top Apps & Packages (" + list.length + ")" : activeCat + " (" + list.length + ")");
    html += '<div class="sw-sec-title"><span>' + esc(title) + '</span></div><div class="sw-grid">';
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const tint = laneTint(p.lane);
      const risk = blastRisk(p.caps);
      html +=
        '<button type="button" class="sw-tile-card" data-pkg="' + esc(p.name) + '">' +
          '<div class="sw-tile-top">' +
            '<div class="sw-ico" style="background:' + tint.bg + ';color:' + tint.fg + '">' + esc(monogram(p.name)) + '</div>' +
            '<div class="sw-tile-meta">' +
              '<div class="sw-tile-name">' + esc(p.name) + '</div>' +
              '<div class="sw-tile-sub">' + esc(p.lane) + ' &middot; ' + risk.tier + ' Risk</div>' +
            '</div>' +
            '<span class="sw-get-pill">Get</span>' +
          '</div>' +
          '<p class="sw-tile-desc">' + esc(p.tagline) + '</p>' +
        '</button>';
    }
    html += '</div>';
    main.innerHTML = html;
    const hcta = document.getElementById("sw-hero-cta");
    if (hcta && feat) hcta.onclick = function () { openPkg(feat.name); };
    const cards = main.querySelectorAll(".sw-tile-card[data-pkg]");
    for (let i = 0; i < cards.length; i++) cards[i].onclick = function () { openPkg(this.getAttribute("data-pkg")); };
    const st = document.getElementById("sw-status-left");
    if (st) st.textContent = "Showing " + list.length + " of " + PKGS.length + " packages · Click any package for permissions & downloads";
  }

  function render() {
    renderRail();
    const main = document.getElementById("sw-main");
    if (!main) return;
    if (selectedPkg && byName[selectedPkg]) return renderPdp(main, byName[selectedPkg]);
    if (activeCat === "packs") return renderPacks(main);
    return renderBrowse(main);
  }

  function syncHash() {
    const h = window.location.hash || "";
    const m = h.match(/^#pkg=([^&]+)/);
    if (m) {
      const nm = decodeURIComponent(m[1]);
      if (byName[nm]) { selectedPkg = nm; return; }
    }
    selectedPkg = null;
  }

  function init() {
    syncHash();
    render();
    const inp = document.getElementById("sw-search");
    if (inp) inp.addEventListener("input", function (e) {
      query = e.target.value || "";
      selectedPkg = null;
      if (activeCat === "packs") activeCat = "discover";
      render();
    });
    const srt = document.getElementById("sw-sort");
    if (srt) srt.addEventListener("change", function (e) {
      sortMode = e.target.value || "name";
      render();
    });
    window.addEventListener("hashchange", function () { syncHash(); render(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
