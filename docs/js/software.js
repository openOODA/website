// ooda-software Web Store — Standalone Binaries & ooda-os Catalog
(function () {
  const PKGS = [{"name":"ooda","lane":"System & Dev","tagline":"openOODA flagship CLI \u2014 in-process verbs, live posture, and tool drivers","intents":"build,test,verify,package,fleet,inspect,cards","verbs":"about,status,doctor,shield,privacy,cap,check,audit,theme,sandbox,verify,sign,sbom,attest,semver,history,elf,nm,readelf,task,make,format,frame,software,infer,install,in,reinstall,rei,update,up,upgrade,remove,rm,uninstall,erase,outdated,check-update,list,ls,search,se,info,show,pm,pkg,sync,hat,dbg,trace,replay,law,prove,env,std,falsify,build,build-deed,det,run,test,clean,fmt,init,qa,context,fix,spec,cards,ooda,layers,rules,ui,security,defense,shell-init,start,feedback,version,help,ports","caps":["FsRead","FsWrite","Process","Env","Time","Alloc","Thread"],"linux":true,"win64":true,"tier":"toolchain"},{"name":"ooda-archive","lane":"System & Dev","tagline":"Deterministic reproducible archive builder, compressor, ZipSlip-safe extractor, and structured binary pack suite","intents":"archive,tar,zip,unzip,zstd,pack,cbor,protobuf,parquet,arrow,system","verbs":"tar,zip,unzip,zstd,archive,pack,cpio,ar,gzip,cbor-decode,cbor-encode,proto-inspect,parquet-info,arrow-info,status,verify,inspect,personas,about","caps":["FsRead","FsWrite","Process","Env","Time","Rand"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-authority","lane":"ooda-os Core","tagline":"Seat sessions, capability policy, admin elevation, federated identity, and consent governance","intents":"authority,auth,login,session,policy,elevation,identity,consent,multicall","verbs":"ooda-authd,ooda-session,ooda-policy,ooda-do,ooda-identity,ooda-consent,auth,login,session,policy,identity,authn,consent,tokens,keys,state,attest,vault,hotpatch,warrant,quorum,lockscreen,status,verify,inspect,export,theme,about","caps":["Process","FsRead","FsWrite","Env"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-boot","lane":"ooda-os Core","tagline":"UEFI GOP/ACPI/DTB bootloader and ELF64 physical segment loader","intents":"boot,uefi,gop,acpi,dtb,elf64,bootloader,bless-boot,rollback","verbs":"ooda-boot,ooda-kernel-boot,status,verify,bless-boot,trial-status,list,rollback,inspect,load,slot-label,theme,about","caps":["FsReadCap","FsWriteCap","EnvCap","FrameCap","DmaCap","TpmCap","BlockCap","SignCap"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-bridge","lane":"System & Dev","tagline":"Model Context Protocol server and crash-diagnosis fold engine","intents":"mcp,bridge,gateway,fold,runner,tools,agents,connect","verbs":"serve,tools,list,schema,call,agents,run,fold,bindgen,connect,about","caps":["FsRead","FsWrite","Process","Env","Tcp"],"linux":true,"win64":true,"tier":"toolchain"},{"name":"ooda-bus","lane":"ooda-os Core","tagline":"System-wide IPC message broker connecting system daemons, devices, and agents","intents":"mcp,ipc,sysbus,bus,message-broker","verbs":"power,log,audio,ipc,ipc-tunnel,flight-queue,wakelock,sensor,rfkill,haptic,thermal,print,av-graph,media-graph,devctl,fabric,status,verify,inspect,about","caps":["Process","Bind","Tcp","FsRead","FsWrite"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-calculator","lane":"Apps","tagline":"Exact decimal CLI calculator: eval, hex/bits, unit converter, and stats","intents":"calc,math,eval,hex,bits,stats,convert,units,cli","verbs":"eval,hex,bits,stats,convert,feedback,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-calendar","lane":"Apps","tagline":"Month/Week/Agenda Calendar CLI with .oot persistence and personal-cloud sync","intents":"calendar,schedule,events,agenda,month,date,sync,cli","verbs":"month,agenda,add,sync,serve,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-camera","lane":"Apps","tagline":"COSMIC Wayland Camera app with Photo/Video/QR modes, automatic EXIF/GPS scrub, ISP pipeline, and Feedback","intents":"camera,photo,video,qr,isp,exif,privacy,capture,gui","verbs":"photo,video,qr,isp,exif-redact,frames,export,capture,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Frame","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-capella","lane":"Games","tagline":"Capella Sortie - pixel-art FreeSpace 2 nebula dogfight flying toy, pure openOODA","intents":"space,combat,nebula,pixel-art,raymarch,flight,hud,dogfight","verbs":"play,shots,soak,about,help,version","caps":["FsWrite","Fs","Process","Env","Ffi","Time","Thread"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-chat","lane":"Apps","tagline":"Capability-gated chat client with room ring, sealed messages, and mail persona","intents":"chat,im,rooms,messages,mail,tui","verbs":"chat,mail,log,post,theme,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-clock","lane":"Apps","tagline":"Clock, Alarms, Stopwatch, and Timer CLI with personal-cloud sync","intents":"clock,time,alarm,stopwatch,timer,world,timezone,sync,cli","verbs":"world,alarm,stopwatch,timer,sync,serve,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-compiler","lane":"System & Dev","tagline":"Self-hosted openOODA compiler (LLVM & native ELF64/PE32+/WASM32)","intents":"compiler,llvm,elf64,pe32,wasm32,build,check,codegen","verbs":"build,check,emit-llvm,emit-obj,tokens,build-hash,about,feedback","caps":["FsRead","FsWrite","Process","Env","Arena","Thread","Rand","CompilerRead"],"linux":true,"win64":false,"tier":"toolchain"},{"name":"ooda-compositor","lane":"ooda-os Core","tagline":"Pure native VMO tiling and floating compositor with live capability border badges","intents":"compositor,vmo,input-lane,tiling,floating,framecap,multicall,system","verbs":"serve,compose,desktop,display,input,dmabuf,stream,win-stream,oov-rec,gesture,autorotate,inspect,status,verify,theme,state,personas,feedback,about","caps":["Process","FsRead","FsWrite","Env","Bind","Fs","Ffi","Gpu"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-connect","lane":"Security & Mesh","tagline":"Unified forward-secret OOH2 ssh/scp/sftp, OOM2 mesh/relay/dns/quorum, service connector, and OOCAP1 ownership tool","intents":"connect,ssh,scp,sftp,mesh,relay,dns,quorum,tunnel,oocap","verbs":"ssh,scp,sftp,mesh,relay,dns,tunnel,keygen,call,pipe,services,routes,register,own,grant,revoke,stat,verify-own,seal,unseal,invite,join,infer,serve,daemon,probe,status,verify,inspect,state,netlock,media-relay,vnic,win-stream,theme,about","caps":["FsRead","FsWrite","Tcp","Bind","Process","Rand","Env"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-corsair","lane":"Games","tagline":"Pixel-art pirate trade-route voyage: sail with the wind, trade cargo, fire broadsides, salvage wrecks","intents":"pixel-art,pirate,sailing,trade-route,voyage,game","verbs":"play,headless,soak,shots,autopilot,about,help,version","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-dashboard","lane":"ooda-os Core","tagline":"Capability-bounded CLI, TUI, WebGPU WebUI, Wayland GUI, and ooda-connect system dashboard","intents":"observe,telemetry,console,mesh,cards,control","verbs":"serve,snapshot,sse,connect,interact,tui,gui,status,verify,inspect,about,theme,console,feedback","caps":["Tcp","Bind","FsRead","FsWrite","Fs","Process","Env","Ffi","Rand","Time"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-database","lane":"System & Dev","tagline":"Distributed database with embedded SQL engine and bounded key-value storage","intents":"database,distributed,shard,replication,quorum,db,sql","verbs":"status,verify,inspect,db-sec,theme,about,local,kv,btree,wal,sql,dump,queue","caps":["FsRead","FsWrite","Net","Process","Time","Rand"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-drivers","lane":"ooda-os Core","tagline":"Unified I/O, accelerator, network/radio, baseband modem, storage, and virtio hardware driver suite","intents":"drivers,io,accel,net,modem,storage,virtio,dma,pci,usb","verbs":"io,accel,net,modem,storage,virt,qmi,mbim,at,esim,sms,voice,apn,dma-fence,audio-dma,hid-vblank,status,verify,inspect,load,list,theme,about","caps":["FsRead","FsWrite","Dma","Mmio","Pci","Irq","Usb","Frame","Rand"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-engine","lane":"Games","tagline":"Deterministic 2D/3D/Voxel/6-DoF simulation, procgen, rollback netcode, and AI engine","intents":"engine,ecs,physics,render,procgen,rollback,netcode,voxel,6dof,simulation,ai,replay","verbs":"ecs,physics,render,procgen,netlock,mind,edit,verify-replay,asset-pack,about","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":false,"tier":"toolchain"},{"name":"ooda-files","lane":"Apps","tagline":"Dual-pane COSMIC Wayland GUI, TUI, loopback WebUI, and capability-bounded file manager","intents":"files,file-manager,browse,ls,copy,move,remove,preview,bookmarks,gui,tui,webui","verbs":"list,ls,mkdir,cp,mv,rm,preview,bookmarks,open,remote,hydrate,evict,pin,unpin,webui,theme,state,inspect,status,verify,personas,about","caps":["Process","FsRead","FsWrite","Fs","Env","Rand","Ffi","Tcp","Bind"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-filesystem","lane":"ooda-os Core","tagline":"Unified capability filesystem, OOVFS-v2 CoW store, OODA-Pool NAS, directory discovery/sync, block/mount/fsck/fs ops, and CapReg64 ACL suite","intents":"vfs,dircap,path-resolution,capability-fs,oovfs2,pool,ls,find,tree,watch,sync,disk,df,du,mount,umount,fsck,luks2,acl","verbs":"mount,umount,ext4,tmpfs,overlay,pool,luks,crypt,iscsi,nfs,ooda-pool,ooda-share,pack-oovfs,inspect-oovfs,v2-mkfs,v2-put,v2-get,v2-ls,v2-inspect,v2-snap,v2-restore,v2-scrub,snapshot,ls,find,tree,path,watch,sync,file,df,du,disk,pool-plan,pool-verify,fsck,fs,acl,vfs-sec,status,verify,inspect,export,theme,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-firewall","lane":"ooda-os Core","tagline":"Stateful packet filtering, firewalld/nftables zones, IDS/canary/honeypot defense, and KEV shield","intents":"firewall,defense,nftables,ids,canary,honeypot,kev,network,boundary","verbs":"firewall,defense,status,verify,inspect,nft,boundary,tunnel,rproxy,ids,canary,honeypot,mutate,unmutate,mutate-verify,llm-tarpit,dram-check,mct-scrub,usb-guard,airgap,sidechannel,kev-sync,kev-audit,kev-shield,realm-policy,fw-sec,about","caps":["FsRead","FsWrite","Process","Env","Time","Net","Alloc"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-firmware","lane":"ooda-os Core","tagline":"Transactional firmware manager: stage, apply on reboot, rollback","intents":"firmware,stage,apply,rollback,fw-sec,uefi","verbs":"status,verify,fw-sec,stage,apply,rollback,about","caps":["FsRead","FsWrite","Process","Env","Time"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-flasher","lane":"Apps","tagline":"Bootable ISO/raw USB and SD image flasher with SHA-256 + ML-DSA-65 verification and removable-device safety lock","intents":"usb,iso,raw,flasher,bootable,sd,media,checksum,tui,gui","verbs":"catalog,devices,checksum,fetch,flash,audit,restore,pack-iso,pack-esp,pack-live,install-ab,theme,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Tcp","Process","Env","Frame","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-flathub","lane":"Apps","tagline":"Standalone Flathub, AppStream, Flatseal-lite, and Bazaar CLI","intents":"flathub,flatpak,appstream,flatseal,bazaar,apps,cli","verbs":"status,bazaar,sync,list,updates,search,info,install,update,remove,prune,perms,perm,verify-ref,about","caps":["FsRead","FsWrite","Process","Env"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-frame","lane":"Apps","tagline":"Universal low-token AI-morphed native viewport with pinnable .oot apps, 2D/3D panes, and desktop HIG + TUI","intents":"ui,frame,viewport,gui,tui,2d,3d,calc,clock,calendar,screenshot,viewer,morph,pin","verbs":"run,render,morph,eval,conv,stats,pin,unpin,pins,audit-ui,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-greeter","lane":"ooda-os Core","tagline":"Pure .oo zero-trust graphical greeter, TPM2 Trust Seal verifier, unified session locker, and split-privilege auth broker","intents":"greeter,auth,tpm2,verity,wayland,session-lock,hearth,duress,rollback,safemode","verbs":"daemon,ui,lock,session-hold,ctl,check-verity,about","caps":["FsRead","FsWrite","Fs","Bind","Env","Ffi","Tpm"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-hardware","lane":"ooda-os Core","tagline":"Multi-architecture Hardware Abstraction Layer (x86_64 LAPIC/IO-APIC, ARM64 GICv3/PSCI, RISC-V CSR/PMP)","intents":"hardware,hal,x86_64,arm64,riscv,lspci,lsusb,sensors,battery,audio","verbs":"ooda-hardware,ooda-hardware-x86,ooda-hardware-arm64,ooda-hardware-riscv,hw,audio,battery,bt,dmesg,media,lshw,lspci,lsusb,sensors,hal-media,rgb,status,verify,inspect,load,theme,about","caps":["FsReadCap","FsWriteCap","EnvCap","RandCap","FrameCap","DmaCap","MmioCap","IrqCap"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-health","lane":"ooda-os Core","tagline":"Autonomous health watchdog, latency probes, telemetry metrics/spans, scrubbing, fencing, and proc ops","intents":"health,watchdog,telemetry,metrics,spans,probe,scrub,fence,proc","verbs":"health,probe,watchdog,oom,telemetry,metrics,spans,scrub,fence,state,ps,top,kill,proc,free,cpuinfo,lscpu,sysctl,worker,mpstat,sleep,throttle,time,timeout,status,verify,inspect,theme,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-inference","lane":"System & Dev","tagline":"Pure .oo local LLM/VLM inference daemon, OOVFS-v2 NVMe VMO streamer, and TPM2 attested runner","intents":"ai,inference,llm,vlm,gguf,safetensors,oovfs2,tpm2,stream,serve,mesh,load-balance","verbs":"serve,run,stream,pull,list,rm,ps,bench,worker,cluster,route,lb-test,models,ingest-media,status,verify,inspect,about","caps":["Process","Bind","Tcp","Fs","FsRead","FsWrite","Env","Gpu"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-island","lane":"Games","tagline":"Deterministic 2.5D Sprite-Stacking Pixel-Art Island Diorama Explorer & Sandbox","intents":"pixelart,diorama,sandbox,sprite-stack,island,2.5d,explorer","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-kernel","lane":"ooda-os Core","tagline":"Mechanism-only Exokernel CPU/memory multiplexer, upcall scheduler, CSpace/CDT, badged IPC, and IOMMU","intents":"kernel,exokernel,scheduler,mm,ipc,iommu,cspace,cdt,unikernel","verbs":"ooda-kernel,ooda-kernel-sched,ooda-kernel-mm,ooda-kernel-ipc,ooda-kernel-ob,ooda-kernel-iommu,ooda-kernel-unikernel,status,verify,inspect,load,dmesg,theme,about","caps":["FsReadCap","FsWriteCap","EnvCap","FrameCap","DmaCap","MmioCap","IrqCap"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-knowledge","lane":"System & Dev","tagline":"Pure-.oo 5-tier cartridge MMU, host-RAM warm cache, multi-cart router, O(V+E) OOEDGE1 traversal, and live .oodb verifier","intents":"knowledge,mmu,router,ooedge1,oodb,ifc,ore,cartridge","verbs":"info,verify-live,route,about","caps":["FsRead"],"linux":true,"win64":false,"tier":"toolchain"},{"name":"ooda-language","lane":"System & Dev","tagline":"Capability-scoped Language Server Protocol & Agent Code Intelligence CLI for .oo and .oot","intents":"lsp,check,symbols,hover,definition,references,search,shape,outline","verbs":"serve,check,symbols,hover,def,search-std,refs,shape,outline,about","caps":["FsRead","FsWrite","Process","Env","CompilerRead"],"linux":true,"win64":true,"tier":"toolchain"},{"name":"ooda-linux","lane":"ooda-os Core","tagline":"Atomic, immutable, LFS-from-source Linux builder in pure .oo with Server and Workstation variants, 11-partition A/B/C SafeMode GPT layout, and ML-DSA-87 manifest verification","intents":"linux,distro,builder,erofs,verity,abc-slots,safemode,sysupdate,repart","verbs":"status,verify,plan,ports,build,pack,pack-iso,refresh-safemode,verify-qemu,about","caps":["FsRead"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-network","lane":"ooda-os Core","tagline":"Unified network daemon, interface/routing/socket/DNS CLI tools, and PCAP inspector","intents":"network,daemon,cli,pcap,tcpdump,ip,ping,ss,dns,routing","verbs":"status,verify,inspect,export,probe,dhcp,ip,ping,ss,dns,dig,host,arp,route,traceroute,netcat,mtr,sock,whois,wg,vpn,pcap,tcpdump,capture,summary,packets,flows,wifi,bluetooth,mdns,ntp,slaac,doh,bgp,ospf,vrrp,bond,vlan,bridge,vswitch,about","caps":["Process","Bind","Tcp","Udp","FsRead","FsWrite","Env"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-notepad","lane":"Apps","tagline":"openOODA Notepad GUI, terminal text/code buffer editor, and interactive fuzzy finder","intents":"editor,text,notepad,notes,edit,vim,nano,fzf,fuzzy-finder,gui,tui","verbs":"notepad,edit,vim,nano,fzf,view,insert,replace,delete-lines,theme,status,verify,inspect,about","caps":["Process","FsRead","FsWrite","Fs","Env","Time","Ffi"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-ocode","lane":"Apps","tagline":"Resident coding and operations agent daemon with durable memory, inference providers, terminal UI, timers, heartbeat, and tiered authority","intents":"agent,assistant,daemon,memory,inference,coding,authority,heartbeat,timer","verbs":"daemon,tui,chat,ask,advisor,status,soul,ledger,compact,recall,code,assign,tasks,dream,timer,memory,models,provider,tick,boot,setup,about","caps":["FsRead","FsWrite","Process","Env","Time","Bind","Tcp"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-ore","lane":"System & Dev","tagline":"Pure-.oo OODA Reasoning Engine (ORE) tokenizer, corpus sharder, trainer, RL gym, and OOORE1 exporter","intents":"ore,reasoning,training,tokenizer,grpo,lora,ooore1","verbs":"status,gate,pack,audit-corpus,tok-train,evolve-check,export-check,gpu-smoke,about","caps":["FsRead","FsWrite","Env","Process","Gpu"],"linux":true,"win64":true,"tier":"toolchain"},{"name":"ooda-os","lane":"ooda-os Core","tagline":"OS lifecycle manager for openOODA: install, verify, repair, A/B slot switching, and rollback","intents":"os,install,verify,repair,switch-slot,rollback,upgrade,tui,gpt,fleet","verbs":"status,verify,plan,apply,install,upgrade,repair,switch-slot,rollback,commit,gen-gpt,tui,gui,setup,first-user,channel,resolve,fleet,about","caps":["FsRead","FsWrite","Process","Env","Time"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-package","lane":"ooda-os Core","tagline":"Cryptographically verified openOODA package manager","intents":"install,update,remove,search,audit,lock,publish","verbs":"install,update,remove,outdated,list,info,search,snapshot,audit,bot,about","caps":["FsRead","FsWrite","Net","Process","Env","Ffi","Time"],"linux":true,"win64":true,"tier":"os"},{"name":"ooda-panel","lane":"ooda-os Core","tagline":"Native desktop status bar, configurable layout studio, launcher, notifications, OSD, and Wayland shell panel","intents":"panel,status-bar,tray,clock,launcher,wayland,capabilities,system","verbs":"bar,gui,tui,daemon,ctl,reload,config,launcher,supermenu,cheatsheet,notify,osd,idle,osk,quicktile,telephony-hud,theme,setup,service,doctor,status,verify,inspect,feedback,about","caps":["Process","FsRead","FsWrite","Fs","Env","Bind","Time","Ffi"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-parcel","lane":"Games","tagline":"Deterministic pure-.oo delivery route & physics puzzle game","intents":"game,delivery,physics,puzzle,wayland","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-passwords","lane":"Apps","tagline":"Sealed password vault, TOTP generator, and personal-cloud sync for openOODA","intents":"passwords,vault,secrets,totp,otp,auth,audit,sync,gui","verbs":"audit,theme,sync,serve,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Frame","Ffi"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-photos","lane":"Apps","tagline":"Native Wayland Photos gallery and image viewer with personal-cloud sync for openOODA","intents":"photos,images,gallery,viewer,draw,export,probe,sync,gui","verbs":"view,photos,draw,export,probe,theme,sync,serve,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Frame","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-portal","lane":"ooda-os Core","tagline":"Live Capability Portal, Privacy HUD, OodaTunnel IPC broker, and isolated XDG gateway for openOODA","intents":"portal,privacy-hud,permissions,mic,camera,clipboard,a11y,wayland,mcp,system","verbs":"setup,doctor,daemon,mcp,grant,lease,revoke,policy,blackout,clip,capture,cast,usb-guard,a11y,dnd,app-gate,hud,prompt,tui,audit,portal-sec,status,verify,inspect,theme,feedback,about","caps":["FsRead","FsWrite","Fs","Env","Bind","Time","Ffi"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-realms","lane":"ooda-os Core","tagline":"Rootless containers, OCI tiers, compatibility realms, burner sessions, deployment rollouts, provisioning, and cluster orchestration","intents":"multi-call,shortcut,container,sandbox,realm,ooda-realm,deploy,provision,build,infer,sched","verbs":"realms,container,layout,runtime-probe,pkg-install,pkg-list,pkg-run,pkg-rm,run-app,box-status,box-start,box-stop,tui,sandbox,sbox,micro,bench,cap,landlock,seccomp,cgroup,cgroup-tree,limits,negatrust,policy,kev-contain,status,verify,inspect,export,theme,about,ooda-realm,realm,update,pack-flatpak,build-flatpak-realm,ooda-core,ooda-buildbox,ooda-inference,burner-session,deploy,release,rollout,apply,approval,migrate,pxe,bmc,vm-fleet,state,build,infer,sched","caps":["Process","FsRead","FsWrite","Env","Time"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-remote","lane":"Apps","tagline":"Virtual machine manager UI over compute cells","intents":"vm,compute,cells,remote,monitor,tui","verbs":"monitor,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-runtime","lane":"System & Dev","tagline":"Pure .oo Native Runtime Substrate (libooda-runtime*.a) & 32-Cap Verifier","intents":"runtime,substrate,caps,verifier,libooda-runtime,nostd","verbs":"check,verify,status,caps,about,theme,feedback","caps":["FsRead","Env"],"linux":true,"win64":false,"tier":"toolchain"},{"name":"ooda-screensaver","lane":"Apps","tagline":"Capability-secured 51-scene 8-bit ASCII screensaver, Wayland daemon, and session-lock engine","intents":"screensaver,idle,lock,wayland,ascii,dpms,daemon","verbs":"launch,preview,text,list,set,tui,lock,unlock,idle,daemon,status,inhibitors,timeout,config,doctor,service,setup,about","caps":["FsRead","FsWrite","Fs","Process","Bind","Time","Ffi","Arena","Gpu"],"linux":true,"win64":true,"tier":"standalone","scr":true},{"name":"ooda-screenshot","lane":"Apps","tagline":"Deterministic PPM capture and region/OCR CLI tool for openOODA","intents":"screenshot,capture,screen,region,ocr,color-picker,cli","verbs":"capture,list,region,screen,window,edit,ocr,pick,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-settings","lane":"ooda-os Core","tagline":"Unified system control center for openOODA desktop, network, security, hardware, health, and AI","intents":"settings,control-center,display,audio,network,security,hardware,theme,ai","verbs":"load,save,theme,screensaver,software,package,profile,network,connect,firewall,security,portal,hardware,drivers,ops,storage,boot,health,ai,panel,compositor,terminal,state,wizard,fonts,tui-apps,inspect,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-shell","lane":"ooda-os Core","tagline":"Capability-bounded command shell with typed streaming pipes and zero-link shortcut dispatch","intents":"shell,repl,pipes,shortcuts,mux,tty,cli","verbs":"shopt,env,repl,shortcuts,resolve,history-fuzzy,jump,prompt-git,date,tty,clear,mux,reset,stty,tput,mcp,about","caps":["Bind","FsRead","FsWrite","Process","Sys","Env","Time","Rand","Alloc","Thread","Ffi"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-sign","lane":"Security & Mesh","tagline":"Signs software packages, install scripts, and releases with detached signatures","intents":"sign,verify,keygen,attest,sbom,cbom,audit,release","verbs":"sign,verify,keygen,token,ssl,dual-sign,dual-verify,dual-keygen,lms,quorum,cbom,attest,audit,history,trace,sbom,semver,status,inspect,about","caps":["FsRead","FsWrite","Process","Env","Time"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-ski","lane":"Games","tagline":"Deterministic pure-.oo alpine slalom & endless downhill arcade game","intents":"game,ski,arcade,slalom,wayland","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Thread"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-software","lane":"Apps","tagline":"Desktop and CLI Software center with WebApp isolation, Bazaar/Flatpak blast-radius inspection, and sync","intents":"software,catalog,package,install,remove,upgrade,flatpak,webapp,blast-radius,sync","verbs":"search,info,install,remove,upgrade,sync,serve,games,flatpak,webapp,open,appimage,pkg,repo,updates,update-all,pin,unpin,hold,unhold,history,undo,rollback,arch,state,audit,catalog,theme,tui,gui,inspect,verify,install-desktop,packs,storage,win,lanes,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":false,"tier":"toolchain"},{"name":"ooda-standard","lane":"System & Dev","tagline":"Zero-Ambient-Authority Standard Library for openOODA (core, fs, net, sec, hw)","intents":"stdlib,standard,library,core,fs,net,sec,hw,capreg64","verbs":"about","caps":[],"linux":false,"win64":false,"tier":"toolchain"},{"name":"ooda-start","lane":"ooda-os Core","tagline":"Pure-OCap PID 1 init manager, CapStore, CapCreds, TriggerGraph, empty-CSpace run, CausalLog, and system ops","intents":"pid1,init,cspace,capstore,capcreds,bless-boot,triggers,causal-log,service,logs,power,cron,clock,watch","verbs":"init,poweroff,reboot,boot,service,status,supervise,verify,inspect,export,start,theme,spawn-sec,capstore,creds,triggers,run,analyze,bless-boot,causal-log,logs,log,power,shutdown,cron,clock,watch,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-studio","lane":"Apps","tagline":"Pure-.oo IDE workbench with LSP panel and ooda-git-ui persona","intents":"ide,editor,lsp,workbench,git,tui","verbs":"ooda-studio,ooda-git-ui,inspect,render-project,record,theme,feedback,status,verify,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-terminal","lane":"Apps","tagline":"Zero-trust native Wayland terminal with Paste-Guard, VT/OSC firewall, split panes/tabs, and graphics","intents":"terminal,shell,pty,vt500,tui,tabs,splits,graphics,osc133,gui","verbs":"run,pty-run,gui,tui-apps,theme-sync,theme,inspect,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-theme","lane":"ooda-os Core","tagline":"Verifiable OKLCH theme engine (41+ presets, 73 tokens), Studio TUI, 14-target fan-out, and RGB policy","intents":"theme,palette,tokens,oklch,apca,cvd,tui,wallpaper,rgb,policy","verbs":"theme,studio,rgb,pack,switch,wallpaper,list,tokens,current,preview,apply,prove,generate,uri,rollback,drift,audit,export,set,border,mode,glyph,fonts-gen,status,verify,inspect,mcp,feedback,about","caps":["FsRead","FsWrite","Process","Env","Time","Ffi"],"linux":true,"win64":false,"tier":"os"},{"name":"ooda-tools","lane":"System & Dev","tagline":"Consolidated data query, CSV, XML, template, codec, digest, grep, sort, diff, patch, and stream reader engine","intents":"data,jq,csv,xml,tmpl,base64,codec,sha256,hash,grep,sort,diff,patch,cat,less,tee,man,md,head,tail","verbs":"jq,csv,xml,tmpl,base64,codec,sha256,hash,grep,sort,diff,patch,cat,less,tee,man,md,head,tail,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Time","Rand"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-torch","lane":"System & Dev","tagline":"Pure-.oo capability-gated GPU tensor, reverse-mode autograd, and 1.58-bit neural engine","intents":"torch,tensor,autograd,gpu,vulkan,cuda,bitlinear,training","verbs":"status,probe,parity,parity-10k,parity-gate,bench,smoke-step,fuse-cart,train-gpu,adapt-cart,upcycle,export-ternary,diloco-merge,about","caps":["FsRead","FsWrite","Env","Gpu"],"linux":true,"win64":false,"tier":"toolchain"},{"name":"ooda-vault","lane":"Security & Mesh","tagline":"TPM2/Shamir encrypted secret vault, cryptographic shredder, and PII/secret redactor","intents":"vault,secrets,tpm2,shamir,redact,pii,shred,hsm,attest","verbs":"vault,redact,get,put,list,rotate,shred,tpm-seal,tpm-attest,tpm-verify,scan,guard,taint,handle,subst,hsm-gen,hsm-sign,hsm-verify,hsm-blind-put,hsm-blind-get,hsm-lms-step,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Rand"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-verify","lane":"Security & Mesh","tagline":"Canonical 8-Hat Zero-Trust Capability-Attenuated OODA Verification & Debugger Host","intents":"verify,audit,debug,trace,replay,boundary,portability,falsify,shape","verbs":"status,verify,inspect,scan,receipt,boundary,portability,card-check,proof,falsify,graph,repro,live,reactive,theme,about,white,gray,blue,purple,green,black,red,yellow,cycle,dbg,trace,replay,mem-gate,seal-lint","caps":["FsRead","FsWrite","Env","Process"],"linux":true,"win64":true,"tier":"toolchain"},{"name":"ooda-version","lane":"System & Dev","tagline":"Native pure-.oo Git-compatible object-store VCS with signed commits and smart-HTTP","intents":"vcs,git,version,commit,diff,log,branch,tag,clone,fetch,push","verbs":"git,status,verify,inspect,about,init,hash-object,cat-file,diff,add,commit,log,branch,tag,clone,fetch,push,verify-commit","caps":["FsRead","FsWrite","Net","Tcp","Process","Env","Time"],"linux":true,"win64":true,"tier":"standalone"},{"name":"ooda-voxel","lane":"Games","tagline":"Original 3D Voxel Sandbox, 144+ Hz Arena FPS & Co-op Raid Shooter","intents":"voxel,sandbox,arena,raid,pqc,fps,3d,world-gen","verbs":"play,sandbox,arena,raid,world-gen,edit,replay,feedback,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"linux":true,"win64":false,"tier":"standalone"},{"name":"ooda-web","lane":"System & Dev","tagline":"Capability-bounded HTTP, WebSocket, GraphQL, CDN, and gateway CLI","intents":"openooda,system,ooda-web,http,ws,gql,serve,gateway,cdn","verbs":"curl,wget,wget2,fetch,hpack,ws,gql,serve,gateway,cdn,status,verify,inspect,about,theme","caps":["Net","Tcp","Bind","FsRead","FsWrite","Process","Time","Env"],"linux":true,"win64":true,"tier":"standalone"}];
  const HUB = "https://github.com/openOODA/install/releases/download/hub";
  const ALIAS = { "ooda-package": "pkg", "ooda-language": "lsp", "ooda-bridge": "mcp", "ooda-sign": "sign", "ooda-os": "os", "ooda-inference": "infer", "ooda-frame": "frame", "ooda-software": "software", "ooda-theme": "theme", "ooda-tools": "tool" };
  const COLLISION = { "ooda-version": 1, "ooda-start": 1, "ooda-health": 1, "ooda-verify": 1 };
  const CATS = [
    { id: "discover", label: "Discover" },
    { id: "standalone", label: "Standalone Apps" },
    { id: "toolchain", label: "Dev & Toolchain" },
    { id: "Apps", label: "Apps" },
    { id: "Games", label: "Games" },
    { id: "Security & Mesh", label: "Security & Mesh" },
    { id: "System & Dev", label: "System & Dev" },
    { id: "ooda-os Core", label: "Included in ooda-os" },
    { id: "packs", label: "Starter Packs", div: true }
  ];
  const PACKS = [
    { name: "Standalone Essentials (No openOODA)", desc: "Single decoupled binaries — zero openOODA needed, XDG/%APPDATA% state, auto-theme if openOODA is installed.", items: ["ooda-vault", "ooda-tools", "ooda-archive", "ooda-screensaver"] },
    { name: "Core Toolchain", desc: "Flagship router CLI, LSP daemon, package manager & 8-hat verifier.", items: ["ooda", "ooda-language", "ooda-package", "ooda-verify"] },
    { name: "Desktop Suite", desc: "Native Linux Wayland & TUI apps for daily work: terminal, files, notepad, frame & calculator.", items: ["ooda-terminal", "ooda-files", "ooda-notepad", "ooda-frame", "ooda-calculator"] },
    { name: "Stealth Mesh & Security", desc: "Zero-trust networking, encrypted vault, signing & AI inference.", items: ["ooda-connect", "ooda-vault", "ooda-sign", "ooda-inference"] },
    { name: "Arcade & Engine Pack", desc: "Pure-.oo deterministic engine and native games.", items: ["ooda-engine", "ooda-voxel", "ooda-capella", "ooda-island", "ooda-parcel", "ooda-ski"] }
  ];

  const IS_WIN = typeof navigator !== "undefined" && /Win/i.test((navigator.platform || "") + " " + (navigator.userAgent || ""));
  const byName = Object.create(null);

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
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
    if (lane === "ooda-os Core") return { bg: "rgba(148,163,184,0.14)", fg: "var(--muted)" };
    return { bg: "rgba(122,162,247,0.16)", fg: "var(--accent)" };
  }
  function routeFor(name) {
    if (ALIAS[name]) return ALIAS[name];
    if (COLLISION[name]) return name;
    return name.indexOf("ooda-") === 0 ? name.slice(5) : name;
  }
  function platBadge(p) {
    if (p.tier === "os") return { text: "ooda-os", cls: "sw-get-pill os" };
    if (p.scr && p.linux) return { text: "Win .scr + Linux", cls: "sw-get-pill" };
    if (p.win64 && p.linux) return { text: "Win + Linux", cls: "sw-get-pill" };
    if (p.linux) return { text: "Linux", cls: "sw-get-pill" };
    return { text: "ooda-os", cls: "sw-get-pill os" };
  }

  let standaloneCnt = 0;
  let toolchainCnt = 0;
  let winCnt = 0;
  for (let i = 0; i < PKGS.length; i++) {
    const p = PKGS[i];
    p._hay = (p.name + " " + p.tagline + " " + p.intents + " " + p.verbs + " " + p.caps.join(" ")).toLowerCase();
    p._risk = blastRisk(p.caps);
    p._tint = laneTint(p.lane);
    p._mono = monogram(p.name);
    p._route = routeFor(p.name);
    p._badge = platBadge(p);
    if (p.tier === "standalone") standaloneCnt++;
    if (p.tier === "toolchain") toolchainCnt++;
    if (p.win64) winCnt++;
    byName[p.name] = p;
  }

  const catCounts = Object.create(null);
  catCounts.discover = PKGS.length;
  catCounts.standalone = standaloneCnt;
  catCounts.toolchain = toolchainCnt;
  catCounts.packs = PACKS.length;
  for (let i = 0; i < PKGS.length; i++) {
    catCounts[PKGS[i].lane] = (catCounts[PKGS[i].lane] || 0) + 1;
  }

  let activeCat = "discover";
  let sortMode = "name";
  let query = "";
  let selectedPkg = null;

  function filteredPkgs() {
    const q = query.trim().toLowerCase();
    const list = PKGS.filter(function (p) {
      if (activeCat === "standalone" && p.tier !== "standalone") return false;
      else if (activeCat === "toolchain" && p.tier !== "toolchain") return false;
      else if (activeCat !== "discover" && activeCat !== "packs" && activeCat !== "standalone" && activeCat !== "toolchain" && p.lane !== activeCat) return false;
      return !q || p._hay.indexOf(q) !== -1;
    });
    list.sort(function (a, b) {
      if (sortMode === "risk_asc") return a._risk.score - b._risk.score || (a.name < b.name ? -1 : 1);
      if (sortMode === "risk_desc") return b._risk.score - a._risk.score || (a.name < b.name ? -1 : 1);
      return a.name < b.name ? -1 : (a.name > b.name ? 1 : 0);
    });
    return list;
  }

  function renderRail() {
    const rail = document.getElementById("sw-rail");
    if (!rail) return;
    if (!rail.dataset.built) {
      let html = "";
      for (let i = 0; i < CATS.length; i++) {
        const c = CATS[i];
        if (c.div) html += '<div class="sw-rail-div"></div>';
        html += '<button type="button" class="sw-rail-item" data-cat="' + esc(c.id) + '"><span>' + esc(c.label) + '</span><span class="sw-rail-cnt">' + (catCounts[c.id] || 0) + '</span></button>';
      }
      html += '<div class="sw-rail-foot">' + standaloneCnt + ' standalone apps<br>' + toolchainCnt + ' dev/toolchain &middot; ' + (PKGS.length - standaloneCnt - toolchainCnt) + ' <span style="white-space:nowrap">ooda-os</span></div>';
      rail.innerHTML = html;
      rail.dataset.built = "1";
    }
    const btns = rail.querySelectorAll(".sw-rail-item");
    for (let i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("on", !selectedPkg && activeCat === btns[i].getAttribute("data-cat"));
    }
  }

  function openPkg(name) {
    if (!byName[name]) return;
    selectedPkg = name;
    const nextHash = "#pkg=" + encodeURIComponent(name);
    if (window.location.hash !== nextHash) history.pushState(null, "", nextHash);
    render();
  }

  function copyText(txt, btn, resetLabel) {
    if (btn._timer) clearTimeout(btn._timer);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        btn.textContent = "Copied!";
        btn._timer = setTimeout(function () { btn.textContent = resetLabel; }, 1400);
      }, function () {
        btn.textContent = "Copy failed";
        btn._timer = setTimeout(function () { btn.textContent = resetLabel; }, 1400);
      });
      return;
    }
    btn.textContent = "Select & Ctrl+C";
    btn._timer = setTimeout(function () { btn.textContent = resetLabel; }, 1800);
  }

  function renderPdp(main, p) {
    const enc = encodeURIComponent(p.name);
    const installCmd = "ooda install " + p.name;
    const directCmd = p.name + " --help";
    const runCmd = p.name === "ooda" ? "ooda --help" : "ooda " + p._route + " --help";
    const linUrl = HUB + "/" + enc + "-linux-x86_64";
    const winUrl = HUB + "/" + enc + "-windows-x86_64.exe";
    const scrUrl = HUB + "/" + enc + "-windows-x86_64.scr";
    let dlStack = "";
    if (p.tier === "os") {
      dlStack = '<a class="sw-dl-btn pri" href="/os.html">Included in ooda-os Live ISO</a>';
      if (p.linux) dlStack += '<a class="sw-dl-btn" href="' + linUrl + '">Linux Static Binary</a>';
      if (p.win64) dlStack += '<a class="sw-dl-btn" href="' + winUrl + '">Download Windows .exe</a>';
    } else if (p.scr) {
      if (IS_WIN) {
        dlStack += '<a class="sw-dl-btn pri" href="' + scrUrl + '">Download Windows .scr (Right-click &rarr; Install)</a>';
        dlStack += '<a class="sw-dl-btn" href="' + winUrl + '">Download Windows .exe (CLI)</a>';
        if (p.linux) dlStack += '<a class="sw-dl-btn" href="' + linUrl + '">Download Linux x86_64</a>';
      } else {
        if (p.linux) dlStack += '<a class="sw-dl-btn pri" href="' + linUrl + '">Download Linux x86_64</a>';
        dlStack += '<a class="sw-dl-btn" href="' + scrUrl + '">Download Windows .scr</a>';
        dlStack += '<a class="sw-dl-btn" href="' + winUrl + '">Download Windows .exe</a>';
      }
    } else {
      if (IS_WIN && p.win64) {
        dlStack += '<a class="sw-dl-btn pri" href="' + winUrl + '">Download Windows .exe</a>';
        if (p.linux) dlStack += '<a class="sw-dl-btn" href="' + linUrl + '">Download Linux x86_64</a>';
      } else {
        if (p.linux) dlStack += '<a class="sw-dl-btn pri" href="' + linUrl + '">Download Linux x86_64</a>';
        if (p.win64) dlStack += '<a class="sw-dl-btn" href="' + winUrl + '">Download Windows .exe</a>';
      }
    }
    const tierLabel = p.tier === "os" ? "ooda-os Core" : (p.tier === "toolchain" ? "Dev & Toolchain" : "Standalone App (Zero openOODA)");
    const cliBars = p.tier === "standalone"
      ? '<div class="sw-cli-bar"><code>$ ' + esc(directCmd) + '</code><button type="button" class="copy-btn" data-copy="' + esc(directCmd) + '">COPY</button></div>' +
        '<div class="sw-cli-bar"><code>$ ' + esc(installCmd) + '</code><button type="button" class="copy-btn" data-copy="' + esc(installCmd) + '">COPY</button></div>'
      : '<div class="sw-cli-bar"><code>$ ' + esc(installCmd) + '</code><button type="button" class="copy-btn" data-copy="' + esc(installCmd) + '">COPY</button></div>' +
        '<div class="sw-cli-bar"><code>$ ' + esc(runCmd) + '</code><button type="button" class="copy-btn" data-copy="' + esc(runCmd) + '">COPY</button></div>';
    const decoupleNote = p.tier === "standalone"
      ? '<div class="sw-info-card"><h3>Zero-openOODA &amp; Integration</h3><p>Decoupled single binary &mdash; runs directly with zero openOODA install, stores settings in <code>~/.config</code> / <code>%APPDATA%</code>, and automatically overlays <code>ooda-theme</code> if openOODA is installed later.</p></div>'
      : '';
    const capsHtml = (p.caps.length ? p.caps : ["Zero-Cap"]).map(function (c) {
      const w = capWeight(c);
      const col = w >= 10 ? "var(--purple)" : (w >= 6 ? "var(--accent)" : (w >= 4 ? "var(--cyan)" : "var(--green)"));
      return '<span class="sw-cap" style="color:' + col + '">' + esc(c) + '</span>';
    }).join("");
    let sigLinks = '<a href="' + HUB + '/SHA256SUMS">SHA256SUMS</a> &middot; <a href="' + HUB + '/SHA256SUMS.sig">SHA256SUMS.sig</a>';
    if (p.linux) sigLinks += ' &middot; <a href="' + linUrl + '.sig">Linux .sig</a>';
    if (p.win64) sigLinks += ' &middot; <a href="' + winUrl + '.sig">Win64 .sig</a>';

    if (p.scr) sigLinks += ' &middot; <a href="' + scrUrl + '.sig">Win64 .scr.sig</a>';

    const backCat = CATS.find(function (c) { return c.id === activeCat; });
    const backLbl = backCat ? backCat.label : activeCat;
    main.innerHTML =
      '<button type="button" class="sw-back" id="sw-back">&larr; Back to ' + esc(backLbl) + '</button>' +
      '<div class="sw-pdp-grid">' +
        '<div class="sw-pdp-left">' +
          '<div class="sw-pdp-head">' +
            '<div class="sw-pdp-ico" style="background:' + p._tint.bg + ';color:' + p._tint.fg + '">' + esc(p._mono) + '</div>' +
            '<div><h2>' + esc(p.name) + '</h2><div class="sw-pdp-sub">' + esc(p.lane) + ' &middot; ' + esc(p._badge.text) + '</div></div>' +
          '</div>' +
          '<span class="sw-vpill">' + tierLabel + ' &middot; OOCARD1</span>' +
          '<div class="sw-dl-stack">' + dlStack + '</div>' +
          cliBars +
        '</div>' +
        '<div class="sw-pdp-right">' +
          '<div class="sw-info-card"><h3>Description &amp; Overview</h3><p>' + esc(p.tagline) + '</p></div>' +
          decoupleNote +
          '<div class="sw-info-card">' +
            '<h3>Declared Capabilities &amp; Blast Radius</h3>' +
            '<div class="sw-risk-row"><span class="sw-risk-pill" style="color:' + p._risk.color + ';border-color:' + p._risk.color + '">' +
              p._risk.tier + ' Risk (' + p._risk.score + ')</span><span class="sw-tile-sub">' + p.caps.length + ' explicit capability tokens</span></div>' +
            '<div class="sw-caps">' + capsHtml + '</div>' +
          '</div>' +
          '<div class="sw-info-card">' +
            '<h3>Verification &amp; Metadata</h3>' +
            '<div class="sw-spec-row">' +
              '<strong>Category:</strong> ' + esc(p.lane) + '<br>' +
              '<strong>Intents:</strong> ' + esc((p.intents || "—").split(",").join(", ")) + '<br>' +
              '<strong>Verbs:</strong> ' + esc((p.verbs || "—").split(",").join(", ")) + '<br>' +
              '<strong>Verify:</strong> ' + sigLinks +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    const st = document.getElementById("sw-status-left");
    if (st) st.textContent = "Inspecting " + p.name + " · " + p.caps.length + " capability tokens";
  }

  function renderPacks(main) {
    let html = '<div class="sw-sec-title"><span>Curated Starter Packs (' + PACKS.length + ')</span></div><div class="sw-pack-grid">';
    for (let i = 0; i < PACKS.length; i++) {
      const pk = PACKS[i];
      const cmd = "ooda install " + pk.items.join(" ");
      const chips = pk.items.map(function (nm) {
        return '<button type="button" class="sw-cap sw-cap-btn" data-open="' + esc(nm) + '">' + esc(nm) + '</button>';
      }).join("");
      html +=
        '<div class="sw-info-card sw-pack-card">' +
          '<div><h3 class="sw-pack-title">' + esc(pk.name) + '</h3><p class="sw-pack-desc">' + esc(pk.desc) + '</p></div>' +
          '<div class="sw-caps">' + chips + '</div>' +
          '<div class="sw-cli-bar"><code>$ ' + esc(cmd) + '</code><button type="button" class="copy-btn" data-copy="' + esc(cmd) + '">COPY</button></div>' +
        '</div>';
    }
    html += '</div>';
    main.innerHTML = html;
    const st = document.getElementById("sw-status-left");
    if (st) st.textContent = "Showing " + PACKS.length + " curated starter packs";
  }

  function renderBrowse(main) {
    const list = filteredPkgs();
    const showHero = activeCat === "discover" && query.trim() === "" && list.length > 0;
    const feat = (IS_WIN ? byName["ooda-screensaver"] : byName["ooda-terminal"]) || byName["ooda"] || list[0];
    let html = "";
    if (showHero && feat) {
      html +=
        '<div class="sw-hero">' +
          '<div class="sw-hero-l">' +
            '<div class="sw-hero-tile" style="background:' + feat._tint.bg + ';color:' + feat._tint.fg + '">' + esc(feat._mono) + '</div>' +
            '<div>' +
              '<span class="sw-feat-pill">FEATURED STANDALONE &middot; ' + esc(feat._badge.text.toUpperCase()) + '</span>' +
              '<h2>' + esc(feat.name) + '</h2>' +
              '<p>' + esc(feat.tagline) + '</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="sw-cta" data-pkg="' + esc(feat.name) + '">View Details</button>' +
        '</div>';
      const quickNames = ["ooda-vault", "ooda-tools", "ooda-archive", "ooda-screensaver"];
      html += '<div class="sw-quick"><span class="sw-quick-lbl">Run Standalone Now (' + (IS_WIN ? "Win64" : "Linux") + '):</span>';
      for (let i = 0; i < quickNames.length; i++) {
        const qp = byName[quickNames[i]];
        if (!qp) continue;
        const qurl = HUB + "/" + encodeURIComponent(qp.name) + (IS_WIN ? (qp.scr ? "-windows-x86_64.scr" : "-windows-x86_64.exe") : "-linux-x86_64");
        html += '<a class="sw-quick-btn" href="' + qurl + '">' + esc(qp.name) + '</a>';
      }
      html += '</div>';
    }
    const title = query.trim() ? ("Search: '" + query.trim() + "' (" + list.length + ")")
      : (activeCat === "discover" ? "All Software (" + list.length + ")" : (activeCat === "standalone" ? "Standalone Apps (" + list.length + ")" : (activeCat === "toolchain" ? "Dev & Toolchain (" + list.length + ")" : activeCat + " (" + list.length + ")")));
    html += '<div class="sw-sec-title"><span>' + esc(title) + '</span></div><div class="sw-grid">';
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      html +=
        '<button type="button" class="sw-tile-card" data-pkg="' + esc(p.name) + '">' +
          '<div class="sw-tile-top">' +
            '<div class="sw-ico" style="background:' + p._tint.bg + ';color:' + p._tint.fg + '">' + esc(p._mono) + '</div>' +
            '<div class="sw-tile-meta">' +
              '<div class="sw-tile-name">' + esc(p.name) + '</div>' +
              '<div class="sw-tile-sub">' + esc(p.lane) + ' &middot; ' + p._risk.tier + '</div>' +
            '</div>' +
            '<span class="' + p._badge.cls + '">' + esc(p._badge.text) + '</span>' +
          '</div>' +
          '<p class="sw-tile-desc">' + esc(p.tagline) + '</p>' +
        '</button>';
    }
    html += '</div>';
    main.innerHTML = html;
    const st = document.getElementById("sw-status-left");
    if (st) st.textContent = "Showing " + list.length + " of " + PKGS.length + " packages · Click any package for downloads & caps";
  }

  function render() {
    renderRail();
    const srt = document.getElementById("sw-sort");
    if (srt) srt.style.display = (selectedPkg || activeCat === "packs") ? "none" : "";
    const sr = document.getElementById("sw-status-right");
    if (sr) sr.textContent = "ooda-software web · " + PKGS.length + " OOCARD1 packages";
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
      try {
        const nm = decodeURIComponent(m[1]);
        if (byName[nm]) { selectedPkg = nm; return; }
      } catch (_) {
        selectedPkg = null;
        return;
      }
    }
    selectedPkg = null;
  }

  function init() {
    syncHash();
    render();
    const rail = document.getElementById("sw-rail");
    if (rail) rail.addEventListener("click", function (e) {
      const btn = e.target.closest(".sw-rail-item[data-cat]");
      if (!btn) return;
      selectedPkg = null;
      if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
      activeCat = btn.getAttribute("data-cat");
      render();
    });
    const main = document.getElementById("sw-main");
    if (main) main.addEventListener("click", function (e) {
      const cp = e.target.closest("[data-copy]");
      if (cp) { copyText(cp.getAttribute("data-copy"), cp, "COPY"); return; }
      if (e.target.closest("#sw-back")) {
        selectedPkg = null;
        history.replaceState(null, "", window.location.pathname + window.location.search);
        render();
        return;
      }
      const op = e.target.closest("[data-open], [data-pkg]");
      if (op) openPkg(op.getAttribute("data-open") || op.getAttribute("data-pkg"));
    });
    const inp = document.getElementById("sw-search");
    if (inp) inp.addEventListener("input", function (e) {
      query = e.target.value || "";
      selectedPkg = null;
      if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
      if (activeCat === "packs") activeCat = "discover";
      render();
    });
    const srt = document.getElementById("sw-sort");
    if (srt) srt.addEventListener("change", function (e) { sortMode = e.target.value; render(); });
    window.addEventListener("hashchange", function () { syncHash(); render(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
