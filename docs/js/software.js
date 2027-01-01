// ooda-software Web Store — Standalone Binaries & ooda-os Catalog
(function () {
  const PKGS = [{"name":"ooda","version":"2.24.1","lane":"System & Dev","tagline":"openOODA flagship CLI \u2014 in-process verbs, live posture, and tool drivers","intents":"build,test,verify,package,fleet,inspect,cards","verbs":"about,status,doctor,shield,privacy,cap,check,audit,theme,sandbox,verify,sign,sbom,attest,semver,history,elf,nm,readelf,task,make,format,frame,software,infer,install,in,reinstall,rei,update,up,upgrade,remove,rm,uninstall,erase,outdated,check-update,list,ls,search,se,info,show,pm,pkg,sync,hat,dbg,trace,replay,law,prove,env,std,falsify,build,build-deed,det,run,test,clean,fmt,init,qa,context,fix,spec,cards,ooda,layers,rules,ui,security,defense,shell-init,start,feedback,version,help,ports","caps":["FsRead","FsWrite","Process","Env","Time","Alloc","Thread"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"f16bfca53b4e7b021966cf268fe3a34c8e2dceb75a1ea3874caef58f8300fdae","linux":"07b750a2ae490b17ff3192d7208073e13e99b8c68c47405eff4b1ff1b3d618ef","windows":"109262e9d8967271cf99eb189da36f9666c25e66c7fb23684d7bc5d9e9de95c1"}},{"name":"ooda-archive","version":"0.3.12","lane":"System & Dev","tagline":"Deterministic reproducible archive builder, compressor, ZipSlip-safe extractor, and structured binary pack suite","intents":"archive,tar,zip,unzip,zstd,pack,cbor,protobuf,parquet,arrow,system","verbs":"tar,zip,unzip,zstd,archive,pack,cpio,ar,gzip,cbor-decode,cbor-encode,proto-inspect,parquet-info,arrow-info,status,verify,inspect,personas,about","caps":["FsRead","FsWrite","Process","Env","Time","Rand"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"f6536e671b86420d2149096991fc5cf9c621d5139e44d6b6c619fa95f796fb32","linux":"b2421ff5acfe03d17305ae9b70e11415f72566e0c56dde86601e4aaec673a1e4","windows":"e933648e6bf388564a9daa9c1d579825eeac6f56fe588dbbd38370834183137a"}},{"name":"ooda-authority","version":"0.9.3","lane":"ooda-os Core","tagline":"Seat sessions, capability policy, admin elevation, federated identity, and consent governance","intents":"authority,auth,login,session,policy,elevation,identity,consent,multicall","verbs":"ooda-authd,ooda-session,ooda-policy,ooda-do,ooda-identity,ooda-consent,auth,login,session,policy,identity,authn,consent,tokens,keys,state,attest,vault,hotpatch,warrant,quorum,lockscreen,status,verify,inspect,export,theme,about","caps":["Process","FsRead","FsWrite","Env"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"bc6cd9b87a1ab919a69e52296c7e88d80e0c02292c78d618f6364fb1e884c67a"}},{"name":"ooda-boot","version":"0.18.4","lane":"ooda-os Core","tagline":"UEFI GOP/ACPI/DTB bootloader and ELF64 physical segment loader","intents":"boot,uefi,gop,acpi,dtb,elf64,bootloader,bless-boot,rollback","verbs":"ooda-boot,ooda-kernel-boot,status,verify,bless-boot,trial-status,list,rollback,inspect,load,slot-label,theme,about","caps":["FsReadCap","FsWriteCap","EnvCap","FrameCap","DmaCap","TpmCap","BlockCap","SignCap"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"8bb74a9246f47ec8137ff61763c9b69690b109038e48e44e76c4a9b05f114c9a"}},{"name":"ooda-bridge","version":"0.13.1","lane":"System & Dev","tagline":"Model Context Protocol server and crash-diagnosis fold engine","intents":"mcp,bridge,gateway,fold,runner,tools,agents,connect","verbs":"serve,tools,list,schema,call,agents,run,fold,bindgen,connect,about","caps":["FsRead","FsWrite","Fs","Bind","Process","Env","Tcp"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"7ecde9d7e7be17fc352326c25e6083efc51c7b4dabf0f8a096bda09bd214d75a","linux":"f4b75e9fbfd693352a5c0c68558fb8de472fd29415e93a8fb1535dd2e9fe9cb6","windows":"dd09f3fe70cbb6d3cd9c26752f9bc21f1414394952bdac38283ec594990be3f8"}},{"name":"ooda-bus","version":"0.22.1","lane":"ooda-os Core","tagline":"System-wide IPC message broker connecting system daemons, devices, and agents","intents":"mcp,ipc,sysbus,bus,message-broker","verbs":"power,log,audio,ipc,ipc-tunnel,flight-queue,wakelock,sensor,rfkill,haptic,thermal,print,av-graph,media-graph,devctl,fabric,status,verify,inspect,about","caps":["Process","Bind","Tcp","FsRead","FsWrite"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"505395f6f910bcaee5d8cf8b7f59f7824651058828a267c676cfbdbec7355d46"}},{"name":"ooda-calculator","version":"0.4.3","lane":"Apps","tagline":"Exact decimal CLI calculator: eval, hex/bits, unit converter, and stats","intents":"calc,math,eval,hex,bits,stats,convert,units,cli","verbs":"eval,hex,bits,stats,convert,feedback,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"4c64276ae4a187f88348e3d5f0118a07d19f7f558ff7943cea064e92c4abd262","linux":"51ae57942957b181c1c6277cf0728c439856ee91172a8333f7c469f0c790e020","windows":"489f8e3cf2b78eb8bebca391ae406c2b74d5c0cce1532b5076f317697a469de9"}},{"name":"ooda-calendar","version":"0.1.6","lane":"Apps","tagline":"Month/Week/Agenda Calendar CLI with .oot persistence and personal-cloud sync","intents":"calendar,schedule,events,agenda,month,date,sync,cli","verbs":"month,agenda,add,sync,serve,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"5314837c94a320bb2b05430401bf0d4925aa6bafd68dbd9fb349384648f4b3cd","linux":"78cb0f687c24a80a449578b8e1d0806d8e0c9ed634f50ac6314cdea630784bd7","windows":"479d9608200be5f046430bf60482771824249f59fadc047f6dc6d85254aa11e1"}},{"name":"ooda-camera","version":"0.7.1","lane":"Apps","tagline":"COSMIC Wayland Camera app with Photo/Video/QR modes, automatic EXIF/GPS scrub, ISP pipeline, and Feedback","intents":"camera,photo,video,qr,isp,exif,privacy,capture,gui","verbs":"photo,video,qr,isp,exif-redact,frames,export,capture,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Frame","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"db204095ca0f3b35dc815739a1abf83b934410f7e677f78cf0359dafe4a685c2","linux":"92796c6cf09b41443ed460ae36df0fa62e2a988ab88b7b52c00664c8255be6f0","windows":"2bb6eb5137e56dc0fd15414eb4875b7a19971b0073a8a54886398463c9de7b82"}},{"name":"ooda-capella","version":"0.1.5","lane":"Games","tagline":"Capella Sortie - pixel-art FreeSpace 2 nebula dogfight flying toy, pure openOODA","intents":"space,combat,nebula,pixel-art,raymarch,flight,hud,dogfight","verbs":"play,shots,soak,about,help,version","caps":["FsWrite","Fs","Process","Env","Ffi","Time","Thread"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"0c790e3ae7cf04167b11ab7fe730e5cc0b26cc860828cde67af8606d674eea67","linux":"f7aed780ce801954b256dd15470cdb90eafb707683c4c62ad4acf2fc9afee5e6","windows":"29f43b5b21c8de704c3a75929332bc243c5508d6c8b1cea4fab8094c4d2c866f"}},{"name":"ooda-chat","version":"0.5.4","lane":"Apps","tagline":"Capability-gated chat client with room ring, sealed messages, and mail persona","intents":"chat,im,rooms,messages,mail,tui","verbs":"chat,mail,log,post,theme,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"c9f8c528eebfcbaa972cee15558c8ea875ab481bad5eb3932b6213e8d9a5d70c","linux":"5f083cc4b9437bebc0275e20f0723df8f7905696ec66fa5be8e6e5b293bb4520","windows":"9c9599cf3fea793e4ef71166f7a29a8548b243a37c5b0368a6682d930d997524"}},{"name":"ooda-clock","version":"0.1.8","lane":"Apps","tagline":"Clock, Alarms, Stopwatch, and Timer CLI with personal-cloud sync","intents":"clock,time,alarm,stopwatch,timer,world,timezone,sync,cli","verbs":"world,alarm,stopwatch,timer,sync,serve,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"55e4a21e6753563b043770f9ebd80c23610455cabb2e94f22cc6a07a71144b41","linux":"f034392b361c29543992278638238bdc7e17a544ecb3e38134a283db8e2111d2","windows":"6e7d3999b7aae100dfbbd9379e1494e8d4e634e7a0646be58a9716f91b362b0f"}},{"name":"ooda-compiler","version":"0.56.0","lane":"System & Dev","tagline":"Self-hosted openOODA compiler (LLVM & native ELF64/PE32+/WASM32)","intents":"compiler,llvm,elf64,pe32,wasm32,build,check,codegen","verbs":"build,check,emit-llvm,emit-obj,tokens,build-hash,about,feedback","caps":["FsRead","FsWrite","Process","Env","Arena","Thread","Rand","CompilerRead"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"708b8f3d69717cdb7fde9efef4ce41ba39075dfb035ba92cd01ba91e41572b07","linux":"cb905d6b7cbec194283e75c11c92e311bb1b479b9d397f96338c7927041e1a9f","windows":"b4fef44be5344232cf82422f26439f5689f7616986b463fc445d71e0522fb852"}},{"name":"ooda-compositor","version":"1.17.1","lane":"ooda-os Core","tagline":"Pure native VMO tiling and floating compositor with live capability border badges","intents":"compositor,vmo,input-lane,tiling,floating,framecap,multicall,system","verbs":"serve,compose,desktop,display,input,dmabuf,stream,win-stream,oov-rec,gesture,autorotate,inspect,status,verify,theme,state,personas,feedback,about","caps":["Process","FsRead","FsWrite","Env","Bind","Fs","Ffi","Gpu"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"4bf19c5a2a19081a00564d41ee9cf7e5263afdaa836327f9b95ae285478380b4"}},{"name":"ooda-connect","version":"0.15.1","lane":"Security & Mesh","tagline":"Unified forward-secret OOH2 ssh/scp/sftp, OOM2 mesh/relay/dns/quorum, service connector, and OOCAP1 ownership tool","intents":"connect,ssh,scp,sftp,mesh,relay,dns,quorum,tunnel,oocap","verbs":"ssh,scp,sftp,mesh,relay,dns,tunnel,keygen,call,pipe,services,routes,register,own,grant,revoke,stat,verify-own,seal,unseal,invite,join,infer,serve,daemon,probe,status,verify,inspect,state,netlock,media-relay,vnic,win-stream,theme,about","caps":["FsRead","FsWrite","Tcp","Bind","Process","Rand","Env"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"9d606c82964c1895cb1b5c110f754333d7f224386b9a244423a6f7955fa9e797","linux":"177edee6663be0f999bfdff5b617502cd1bb526c6e6657b0cec4c396b1273fbd","windows":"cb4725ce1ad1d1d4ffb5a234afa5854b9e793372daeb47b422f1744432595b87"}},{"name":"ooda-corsair","version":"0.1.0","lane":"Games","tagline":"Pixel-art pirate trade-route voyage: sail with the wind, trade cargo, fire broadsides, salvage wrecks","intents":"pixel-art,pirate,sailing,trade-route,voyage,game","verbs":"play,headless,soak,shots,autopilot,about,help,version","caps":["FsRead","FsWrite","Process","Env"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"8bd34b30cc42264b52e4b8e08fdcda0c95bf3e9a20ce184813e9d8d17a3c3bbe","linux":"6896669f5c9f04b19785e04ba28418b66fb5a30caed757748b3785d15c030484","windows":"772bf0f44aac0cd87522b6aa9156f37c0d021c28584a964f168707abcf13b500"}},{"name":"ooda-dashboard","version":"1.2.3","lane":"ooda-os Core","tagline":"Capability-bounded CLI, TUI, WebGPU WebUI, Wayland GUI, and ooda-connect system dashboard","intents":"observe,telemetry,console,mesh,cards,control","verbs":"serve,snapshot,sse,connect,interact,tui,gui,status,verify,inspect,about,theme,console,feedback","caps":["Tcp","Bind","FsRead","FsWrite","Fs","Process","Env","Ffi","Rand","Time"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"os","sha256":{"openooda":"8a7f140e8decbfe62df8c899b384d6b098e9d0d43a941c6869f5745e410900d0","linux":"498d14940d1dc1e0723e276635f198195d4b2eefab80311b3fb3260d9a7373ea","windows":"b9b6e341634f432eda89ba8f7e927e68b3b8f8e46543925882be8dc78c4dd457"}},{"name":"ooda-database","version":"0.10.2","lane":"System & Dev","tagline":"Distributed database with embedded SQL engine and bounded key-value storage","intents":"database,distributed,shard,replication,quorum,db,sql","verbs":"status,verify,inspect,db-sec,theme,about,local,kv,btree,wal,sql,dump,queue","caps":["FsRead","FsWrite","Net","Process","Time","Rand"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"85d5cda40788731305cb5fb9682f2a5c97c9dd4418609df9f71ed1c4749b4f45","linux":"b65731cf82a258cae2bbccbaf38955a7df8e264d96bd562078c2a99ef0da4333","windows":"ded4a4fe9d42f9dd51e80b58562dcc220c6f21c225f094aae23b3842d1dd7f43"}},{"name":"ooda-drivers","version":"0.22.6","lane":"ooda-os Core","tagline":"Unified I/O, accelerator, network/radio, baseband modem, storage, and virtio hardware driver suite","intents":"drivers,io,accel,net,modem,storage,virtio,dma,pci,usb","verbs":"io,accel,net,modem,storage,virt,qmi,mbim,at,esim,sms,voice,apn,dma-fence,audio-dma,hid-vblank,status,verify,inspect,load,list,theme,about","caps":["FsRead","FsWrite","Dma","Mmio","Pci","Irq","Usb","Frame","Rand"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"290f4b70aca65bbcf62623972ca9af35a5c66aa103e672d4bd1f612514f47946"}},{"name":"ooda-engine","version":"0.21.2","lane":"System & Dev","tagline":"Pure .oo local LLM/VLM inference daemon, OOVFS-v2 NVMe VMO streamer, and TPM2 attested runner","intents":"ai,inference,llm,vlm,gguf,safetensors,oovfs2,tpm2,stream,serve,mesh,load-balance","verbs":"serve,run,stream,pull,list,rm,ps,bench,worker,cluster,route,lb-test,models,ingest-media,status,verify,inspect,about","caps":["Process","Bind","Tcp","Fs","FsRead","FsWrite","Env","Gpu"],"deps":["ooda-standard","ooda-facts"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"76e56f28cbb946c300529c990f53f3d9833bc9a03e55e3b7d76df47c60320284","linux":"5ecd75247554324819f1b358dc97d0aa837690ec8b37d13a903a6175c934f7fe","windows":"487bdeb3af6cf299ecbb2de98b48c463c97fc664e8091274134fb3efbd390897"}},{"name":"ooda-facts","version":"0.6.1","lane":"System & Dev","tagline":"Pure-.oo 5-tier facts MMU, host-RAM warm cache, multi-fact router, O(V+E) OOEDGE1 traversal, and live .oodb verifier","intents":"facts,knowledge,mmu,router,ooedge1,oodb,ifc,ore","verbs":"info,verify-live,route,about","caps":["FsRead"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"97047fe9e705412ccab242cbe5d06cdcbb5c9dbf923f2c8a5c0054193dccee0d","linux":"f21f040a8e5f42559551f78ac96bf2bb31566cc3e12336be206e3c7974b0fb8f","windows":"60a2e95bb547beda99021b115186178524c219f34ba44ec5dcbe93279d086f87"}},{"name":"ooda-files","version":"0.8.8","lane":"Apps","tagline":"Dual-pane COSMIC Wayland GUI, TUI, loopback WebUI, and capability-bounded file manager","intents":"files,file-manager,browse,ls,copy,move,remove,preview,bookmarks,gui,tui,webui","verbs":"list,ls,mkdir,cp,mv,rm,preview,bookmarks,open,remote,hydrate,evict,pin,unpin,webui,theme,state,inspect,status,verify,personas,about","caps":["Process","FsRead","FsWrite","Fs","Env","Rand","Ffi","Tcp","Bind"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"730e97eb031b79f5ea5b41f0d2dabae11dec187ef3843f87fe478d5a9062c38d","linux":"308fd5dceebaf377e4f1fb142f65b9000305e4fafc5f3d9a4b77f2edf2ec9493","windows":"75571751766b6579fba34f50dd99f80387092cb3f77c9055ef69923b13a2f32a"}},{"name":"ooda-filesystem","version":"0.13.6","lane":"ooda-os Core","tagline":"Unified capability filesystem, OOVFS-v2 CoW store, OODA-Pool NAS, directory discovery/sync, block/mount/fsck/fs ops, and CapReg64 ACL suite","intents":"vfs,dircap,path-resolution,capability-fs,oovfs2,pool,ls,find,tree,watch,sync,disk,df,du,mount,umount,fsck,luks2,acl","verbs":"mount,umount,ext4,tmpfs,overlay,pool,luks,crypt,iscsi,nfs,ooda-pool,ooda-share,pack-oovfs,inspect-oovfs,v2-mkfs,v2-put,v2-get,v2-ls,v2-inspect,v2-snap,v2-restore,v2-scrub,snapshot,ls,find,tree,path,watch,sync,file,df,du,disk,pool-plan,pool-verify,fsck,fs,acl,vfs-sec,status,verify,inspect,export,theme,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"os","sha256":{"openooda":"e28462a8d7afc5e94c573d4f0f7cc033f6564e1079148cd6ef63709f82928ee3","linux":"3832b7e760dc2fd82f2aaa7a404b28fb65054a7a2d5ba42cc91c0e1b97c80e8d","windows":"1fbb59c99ff3b1e563d97e9cbde7688aea65af526b7440501aef400a376100fb"}},{"name":"ooda-firewall","version":"0.13.5","lane":"ooda-os Core","tagline":"Stateful packet filtering, firewalld/nftables zones, IDS/canary/honeypot defense, and KEV shield","intents":"firewall,defense,nftables,ids,canary,honeypot,kev,network,boundary","verbs":"firewall,defense,status,verify,inspect,nft,boundary,tunnel,rproxy,ids,canary,honeypot,mutate,unmutate,mutate-verify,llm-tarpit,dram-check,mct-scrub,usb-guard,airgap,sidechannel,kev-sync,kev-audit,kev-shield,realm-policy,fw-sec,about","caps":["FsRead","FsWrite","Process","Env","Time","Net","Alloc"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"00738e859a18bb23a7369b7688f442e8248615737fbce1aa67c55869410077c0","linux":"5dcfc925890c99d0a6d3cc26a62cf9bdf52f26bc6118df57b1fa2fd290accdf1"}},{"name":"ooda-firmware","version":"0.3.3","lane":"ooda-os Core","tagline":"Transactional firmware manager: stage, apply on reboot, rollback","intents":"firmware,stage,apply,rollback,fw-sec,uefi","verbs":"status,verify,fw-sec,stage,apply,rollback,about","caps":["FsRead","FsWrite","Process","Env","Time"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"4c6655c4c63b46982d8bfd871d809d0d35d12fc754b5f20f1e9c3e2c9991f4a0"}},{"name":"ooda-flasher","version":"0.6.2","lane":"Apps","tagline":"Bootable ISO/raw USB and SD image flasher with SHA-256 + ML-DSA-65 verification and removable-device safety lock","intents":"usb,iso,raw,flasher,bootable,sd,media,checksum,tui,gui","verbs":"catalog,devices,checksum,fetch,flash,audit,restore,pack-iso,pack-esp,pack-live,install-ab,theme,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Tcp","Process","Env","Frame","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"08bc4472195a4be1181eecc76cdbd1d2f26b4dc30b2279abc5c5e0453983ebd4","linux":"17094f84a681859a7e5b2ee3d4e408f7b1de64f0a4d5c30426c61f3246a41234","windows":"e9c71edca661ea3b1b59a9cd1a3beafa8f79807a27737c53b033805f7fe415b0"}},{"name":"ooda-flathub","version":"0.2.0","lane":"Apps","tagline":"Standalone Flathub, AppStream, Flatseal-lite, and Bazaar CLI","intents":"flathub,flatpak,appstream,flatseal,bazaar,apps,cli","verbs":"status,bazaar,sync,list,updates,search,info,install,update,remove,prune,perms,perm,verify-ref,about","caps":["FsRead","FsWrite","Process","Env"],"deps":["ooda-standard"],"targets":[],"linux":true,"win64":false,"tier":"standalone","sha256":{}},{"name":"ooda-forge","version":"0.4.1","lane":"System & Dev","tagline":"Pure-.oo capability-gated GPU tensor, reverse-mode autograd, and 1.58-bit neural engine","intents":"torch,tensor,autograd,gpu,vulkan,cuda,bitlinear,training","verbs":"status,probe,parity,parity-10k,parity-gate,bench,smoke-step,fuse-cart,train-gpu,adapt-cart,upcycle,export-ternary,diloco-merge,about","caps":["FsRead","FsWrite","Env","Gpu"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"toolchain","sha256":{"openooda":"39cc2bae1dee470f232e3d96f345612d4f298f88e9fde5d87556895e571d5677","linux":"70cbe36d48cd530dff0163e4202fb5a9f5d216b44eaa9600eb0d0c2766135320"}},{"name":"ooda-frame","version":"0.11.1","lane":"Apps","tagline":"Universal low-token AI-morphed native viewport with pinnable .oot apps, 2D/3D panes, and desktop HIG + TUI","intents":"ui,frame,viewport,gui,tui,2d,3d,calc,clock,calendar,screenshot,viewer,morph,pin","verbs":"run,render,morph,eval,conv,stats,pin,unpin,pins,audit-ui,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"299f2c690f50f90c2af75654c930e98cfe473a91003f479a0409203e67051d57","linux":"ed9ca66d69d8883487f0eac5017a383695632b35e8397e67f97e86b3a5f4d4de","windows":"86d025d4c533deba84d545e8e30b4d2459418409f6be223afbbc7a768ca4ee7c"}},{"name":"ooda-greeter","version":"0.1.0","lane":"ooda-os Core","tagline":"Pure .oo zero-trust graphical greeter, TPM2 Trust Seal verifier, unified session locker, and split-privilege auth broker","intents":"greeter,auth,tpm2,verity,wayland,session-lock,hearth,duress,rollback,safemode","verbs":"daemon,ui,lock,session-hold,ctl,check-verity,about","caps":["FsRead","FsWrite","Fs","Bind","Env","Ffi","Tpm"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"c990cd5c6f1571910cb52d87bda01e3b2e3fd9a9ad133d3ca7c27462e449a2d8","linux":"9a08ca309d267ddad862e3385361bcf7cd8f2cec650f92cd1cfbbab94ebc7471"}},{"name":"ooda-hardware","version":"0.16.1","lane":"ooda-os Core","tagline":"Multi-architecture Hardware Abstraction Layer (x86_64 LAPIC/IO-APIC, ARM64 GICv3/PSCI, RISC-V CSR/PMP)","intents":"hardware,hal,x86_64,arm64,riscv,lspci,lsusb,sensors,battery,audio","verbs":"ooda-hardware,ooda-hardware-x86,ooda-hardware-arm64,ooda-hardware-riscv,hw,audio,battery,bt,dmesg,media,lshw,lspci,lsusb,sensors,hal-media,rgb,status,verify,inspect,load,theme,about","caps":["FsReadCap","FsWriteCap","EnvCap","RandCap","FrameCap","DmaCap","MmioCap","IrqCap"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"e4a944a8ea2ea88c0152f8fbd9906d0d1022c7ccf5aa32af6b3a3c3abbbb3599","linux":"34d513c86691ce2d395aba94fcafe8eb626528c171f3d09f45ca5d07c2ecef49"}},{"name":"ooda-health","version":"0.7.9","lane":"ooda-os Core","tagline":"Autonomous health watchdog, latency probes, telemetry metrics/spans, scrubbing, fencing, and proc ops","intents":"health,watchdog,telemetry,metrics,spans,probe,scrub,fence,proc","verbs":"health,probe,watchdog,oom,telemetry,metrics,spans,scrub,fence,state,ps,top,kill,proc,free,cpuinfo,lscpu,sysctl,worker,mpstat,sleep,throttle,time,timeout,status,verify,inspect,theme,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"618ca0268ebd26247cc2cc17ca9ae44c46a372caf2f1a50e81b39796508e3ff0","linux":"d076b8c317325df455222273a7e6d726cce89e665fac2b6fa371ff0cdd16b113"}},{"name":"ooda-island","version":"0.2.6","lane":"Games","tagline":"Deterministic 2.5D Sprite-Stacking Pixel-Art Island Diorama Explorer & Sandbox","intents":"pixelart,diorama,sandbox,sprite-stack,island,2.5d,explorer","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"4109efa3a58b8921b1ae80fd475ad40930e46bc83c4c11f747dec60b7210f724","linux":"79169c881628d62d04782931b97e04795d3ebddbdbd775f03a6b74b6f5cd1afa","windows":"b376b189302e0ec82866aa36a65b414e0052245f83a8f75f91d58d01fbb5b126"}},{"name":"ooda-kernel","version":"0.35.7","lane":"ooda-os Core","tagline":"Mechanism-only Exokernel CPU/memory multiplexer, upcall scheduler, CSpace/CDT, badged IPC, and IOMMU","intents":"kernel,exokernel,scheduler,mm,ipc,iommu,cspace,cdt,unikernel","verbs":"ooda-kernel,ooda-kernel-sched,ooda-kernel-mm,ooda-kernel-ipc,ooda-kernel-ob,ooda-kernel-iommu,ooda-kernel-unikernel,status,verify,inspect,load,dmesg,theme,about","caps":["FsReadCap","FsWriteCap","EnvCap","FrameCap","DmaCap","MmioCap","IrqCap"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"39a94d0f75add0dd2e2644fa01d770ae2e4d7d6bc42883285bdee8f2055141fb"}},{"name":"ooda-language","version":"0.8.4","lane":"System & Dev","tagline":"Capability-scoped Language Server Protocol & Agent Code Intelligence CLI for .oo and .oot","intents":"lsp,check,symbols,hover,definition,references,search,shape,outline","verbs":"serve,check,symbols,hover,def,search-std,refs,shape,outline,about","caps":["FsRead","FsWrite","Process","Env","CompilerRead"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"a0cb905796805e24ead4ff51e5508bfffce1ecc37cfa7aae7f2dc55b09cac58b","linux":"0bccde7dfcaabd1abb100ef9c1efda460c98bb337b36736f10bc9bb7ddae05de","windows":"e99738cc1167d9b2861c0a8a6cd5f24f2415eb36fe73431e6be4d86206defb2a"}},{"name":"ooda-linux","version":"0.1.1","lane":"ooda-os Core","tagline":"Atomic, immutable, LFS-from-source Linux builder in pure .oo with Server and Workstation variants, 11-partition A/B/C SafeMode GPT layout, and ML-DSA-87 manifest verification","intents":"linux,distro,builder,erofs,verity,abc-slots,safemode,sysupdate,repart","verbs":"status,verify,plan,ports,build,pack,pack-iso,refresh-safemode,verify-qemu,about","caps":["FsRead"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"70802631bb40c36f20be2d6a479fa9e1e3723beb9c3c5fc4d769bdb0e7531fdb","linux":"4028baa34d7980458911acbe9d5fcf6f4a5b811dd1392e4ffe4db6619dd3b447"}},{"name":"ooda-loop","version":"1.2.0","lane":"System & Dev","tagline":"Pure-.oo OODA Reasoning Engine (ORE) tokenizer, corpus sharder, trainer, RL gym, and OOORE1 exporter","intents":"ore,reasoning,training,tokenizer,grpo,lora,ooore1","verbs":"status,gate,pack,audit-corpus,tok-train,evolve-check,export-check,gpu-smoke,about","caps":["FsRead"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"3c88d9c4c651dba3acd3a6fcd8922cbe5ef2a9517a18fbdb5191b88cebf129b2","linux":"f77579ca7a4820db805c224abb0f53114961e470f5e4cd5c28c87761af50b21c","windows":"f16780fe3f81fbf7ce4016e45d8ed2cec6c4228eb4e53fd4f47d9355d4849f4b"}},{"name":"ooda-network","version":"0.15.7","lane":"ooda-os Core","tagline":"Unified network daemon, interface/routing/socket/DNS CLI tools, and PCAP inspector","intents":"network,daemon,cli,pcap,tcpdump,ip,ping,ss,dns,routing","verbs":"status,verify,inspect,export,probe,dhcp,ip,ping,ss,dns,dig,host,arp,route,traceroute,netcat,mtr,sock,whois,wg,vpn,pcap,tcpdump,capture,summary,packets,flows,wifi,bluetooth,mdns,ntp,slaac,doh,bgp,ospf,vrrp,bond,vlan,bridge,vswitch,about","caps":["Process","Bind","Tcp","Udp","FsRead","FsWrite","Env"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"ff84a613087a3d57ec7905f0dc24573a3f1a4355dbfb0df92b7084c7bb00d3c5","linux":"981844c72867891b65a413fe00e15a399bc437476a5a5ed1b870c0c1f377c86c"}},{"name":"ooda-notepad","version":"0.6.10","lane":"Apps","tagline":"openOODA Notepad GUI, terminal text/code buffer editor, and interactive fuzzy finder","intents":"editor,text,notepad,notes,edit,vim,nano,fzf,fuzzy-finder,gui,tui","verbs":"notepad,edit,vim,nano,fzf,view,insert,replace,delete-lines,theme,status,verify,inspect,about","caps":["Process","FsRead","FsWrite","Fs","Env","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"4aaa0ba13f2b7468c913391f590805cbd01f494d570262f5a8a8d6e4ee8b972f","linux":"95682f01679bfd9d49ebd2488783b225a0ff7a33cfc60371c28f75f0dc56eff6","windows":"93dd3750323b73a0cebf2fe24d954f8b29fc804f09fed11778bdab1c43c5108d"}},{"name":"ooda-ocode","version":"0.13.0","lane":"Apps","tagline":"Resident coding and operations agent daemon with durable memory, inference providers, terminal UI, timers, heartbeat, and tiered authority","intents":"agent,assistant,daemon,memory,inference,coding,authority,heartbeat,timer","verbs":"daemon,tui,chat,ask,advisor,status,soul,ledger,compact,recall,code,assign,tasks,dream,timer,memory,models,provider,tick,boot,setup,about","caps":["FsRead","FsWrite","Process","Env","Time","Bind","Tcp"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"0a5e62665b3f9e59db401e4d66361583c3b93140d115100122ca14f013301e28","linux":"8576aa1bc3f2b6c782b72ccb35d02583b4ff101a7d9b55f4008978bc2018998d","windows":"521ab41fec75cb961dd1290d89b2de50c173d48269eac4781db30775bfaf3413"}},{"name":"ooda-os","version":"0.9.9","lane":"ooda-os Core","tagline":"OS lifecycle manager for openOODA: install, verify, repair, A/B slot switching, and rollback","intents":"os,install,verify,repair,switch-slot,rollback,upgrade,tui,gpt,fleet","verbs":"status,verify,plan,apply,install,upgrade,repair,switch-slot,rollback,commit,gen-gpt,tui,gui,setup,first-user,channel,resolve,fleet,about","caps":["FsRead","FsWrite","Process","Env","Time"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"os","sha256":{"openooda":"b461d650569ba448323c242b732ec5e6243b38b48e8994468bd41ed45b2b86ce","linux":"8327c057c892f01a33e62fefb6e90aca67e2dcc51660513ffdd35055558c80d3","windows":"40cde4c57dbf1da56de8e6769799745ea3efd2d829100e36de974a9d157d8f3b"}},{"name":"ooda-package","version":"2.38.2","lane":"ooda-os Core","tagline":"Cryptographically verified openOODA package manager","intents":"install,update,remove,search,audit,lock,publish","verbs":"install,update,remove,outdated,list,info,search,snapshot,audit,bot,about","caps":["FsRead","FsWrite","Net","Process","Env","Ffi","Time"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"os","sha256":{"openooda":"bbc0ebb4a256327538062c35219a9f375ee3b4f63df2baf0cb7220a167c6389c","linux":"f0abb366abdc408172e2a5783b86760a04aef151f979874814f2b68674a7b29c","windows":"28c7927bad0c8a13c8ce6e3fa3aed9898ceaefdb561ce1d761b520d24ec007e4"}},{"name":"ooda-panel","version":"1.9.5","lane":"ooda-os Core","tagline":"Native desktop status bar, configurable layout studio, launcher, notifications, OSD, and Wayland shell panel","intents":"panel,status-bar,tray,clock,launcher,wayland,capabilities,system","verbs":"bar,gui,tui,daemon,ctl,reload,config,launcher,supermenu,cheatsheet,notify,osd,idle,osk,quicktile,telephony-hud,theme,setup,service,doctor,status,verify,inspect,feedback,about","caps":["Process","FsRead","FsWrite","Fs","Env","Bind","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"8c6580e201984802863a1451a83f6db9492cacaa43f727296d7eacb4fd30cb20"}},{"name":"ooda-parcel","version":"0.1.2","lane":"Games","tagline":"Deterministic pure-.oo delivery route & physics puzzle game","intents":"game,delivery,physics,puzzle,wayland","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"deps":["ooda-standard"],"targets":["linux"],"linux":true,"win64":false,"openooda":false,"tier":"standalone","sha256":{"linux":"5a57e10106684b91260e7f32d9c373fd59572cb94f7b53bf5d5c5a251a4e36de"}},{"name":"ooda-passwords","version":"0.5.7","lane":"Apps","tagline":"Sealed password vault, TOTP generator, and personal-cloud sync for openOODA","intents":"passwords,vault,secrets,totp,otp,auth,audit,sync,gui","verbs":"audit,theme,sync,serve,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Frame","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"3d50dad92bedbb52d12502a5306189359ab2c58b53db1808ccf331744763265e","linux":"36de91dc8235376fe5261d515da00dbde6183c66f29bc1a37e7f85d470ea3bbf","windows":"c3209aa3903d51beed0b75de9365345caba7d363856bd7cd0204bbf5558a5c32"}},{"name":"ooda-photos","version":"0.8.1","lane":"Apps","tagline":"Native Wayland Photos gallery and image viewer with personal-cloud sync for openOODA","intents":"photos,images,gallery,viewer,draw,export,probe,sync,gui","verbs":"view,photos,draw,export,probe,theme,sync,serve,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Fs","Process","Env","Frame","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"0b31466936028b7ab980e169080ca66e77e4bbdd38156b785a94787e37a1f2c1","linux":"5ff99a02f5a3b2468500e23ea4c4fe6fec02b3e77fdc4dab3116cf3871ba13b9","windows":"aab8fd656f200d1036d0ce97029715e90331f419d93cea71cb4716e3da56b68e"}},{"name":"ooda-portal","version":"1.2.1","lane":"ooda-os Core","tagline":"Live Capability Portal, Privacy HUD, OodaTunnel IPC broker, and isolated XDG gateway for openOODA","intents":"portal,privacy-hud,permissions,mic,camera,clipboard,a11y,wayland,mcp,system","verbs":"setup,doctor,daemon,mcp,grant,lease,revoke,policy,blackout,clip,capture,cast,usb-guard,a11y,dnd,app-gate,hud,prompt,tui,audit,portal-sec,status,verify,inspect,theme,feedback,about","caps":["FsRead","FsWrite","Fs","Env","Bind","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"8a39c14afc9863701391565448d1c8985761f87279365bb9092c49f345e2f230","linux":"bf2e2b0d928f0b3de532681ddb2f66a8713d978403f9367fddaaea12e853bde1"}},{"name":"ooda-realms","version":"0.19.1","lane":"ooda-os Core","tagline":"Rootless containers, OCI tiers, compatibility realms, burner sessions, deployment rollouts, provisioning, and cluster orchestration","intents":"multi-call,shortcut,container,sandbox,realm,ooda-realm,deploy,provision,build,infer,sched","verbs":"realms,container,layout,runtime-probe,pkg-install,pkg-list,pkg-run,pkg-rm,run-app,box-status,box-start,box-stop,tui,sandbox,sbox,micro,bench,cap,landlock,seccomp,cgroup,cgroup-tree,limits,negatrust,policy,kev-contain,status,verify,inspect,export,theme,about,ooda-realm,realm,update,pack-flatpak,build-flatpak-realm,ooda-core,ooda-buildbox,ooda-engine,burner-session,deploy,release,rollout,apply,approval,migrate,pxe,bmc,vm-fleet,state,build,infer,sched","caps":["Process","FsRead","FsWrite","Env","Time"],"deps":["ooda-standard"],"targets":["openooda","linux"],"linux":true,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"dcb18171f05ed3f49475703f12a97d88f025dd01da015ff2b41159f8f6474bc9","linux":"6a70bac205f0266dd9f354cb10320feb2db35474f5d7e01adef38662addd5459"}},{"name":"ooda-remote","version":"0.5.7","lane":"Apps","tagline":"Virtual machine manager UI over compute cells","intents":"vm,compute,cells,remote,monitor,tui","verbs":"monitor,theme,feedback,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"c6c082d74f395075592fe448c5c5ab21d39d2133e1bd72b589d17a9d37f77cd4","linux":"03528e75676d9bfa235fa2b20206a24bb1e6fec50376a81b59531e3646d65b57","windows":"ec8c700060627c8fb5720323ae282e705c35c035f2052a235f521cb69a3393da"}},{"name":"ooda-runtime","version":"6.21.0","lane":"System & Dev","tagline":"Pure .oo Native Runtime Substrate (libooda-runtime*.a) & 32-Cap Verifier","intents":"runtime,substrate,caps,verifier,libooda-runtime,nostd","verbs":"check,verify,status,caps,about,theme,feedback","caps":["FsRead","Env"],"deps":["ooda-standard"],"targets":["linux"],"linux":true,"win64":false,"openooda":false,"tier":"toolchain","sha256":{"linux":"a23cf9970e6549b94cdb914b194df5028c17a89d6319adcbde00a838072fbfc1"}},{"name":"ooda-screensaver","version":"6.0.3","lane":"Apps","tagline":"Capability-secured 51-scene 8-bit ASCII screensaver, Wayland daemon, and session-lock engine","intents":"screensaver,idle,lock,wayland,ascii,dpms,daemon","verbs":"launch,preview,text,list,set,tui,lock,unlock,idle,daemon,status,inhibitors,timeout,config,doctor,service,setup,about","caps":["FsRead","FsWrite","Fs","Process","Bind","Time","Ffi","Arena","Gpu"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"scr":true,"tier":"standalone","sha256":{"openooda":"2bec44891d4123af86060d06f0a8b1cf05390dee61ca676332251f8bd2dcc95d","linux":"c2802865e5ba7384da36158468a9c2360f5c33c199d8c2b824efa99e32ab6edb","windows":"519670715fa37cf3934ebd03e435ada4d06676b5674b3e46f96252e2b1c805d8","windows_scr":"3049b42621c0e05797a21422ec50208c013b215ba32cf81d3b000bbd4650e107"}},{"name":"ooda-screenshot","version":"0.2.6","lane":"Apps","tagline":"Deterministic PPM capture and region/OCR CLI tool for openOODA","intents":"screenshot,capture,screen,region,ocr,color-picker,cli","verbs":"capture,list,region,screen,window,edit,ocr,pick,feedback,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"fb64098f97bfc89dcb15936493649f85ff13582b9032dfae2fa8e4a0aaace0b0","linux":"3478fa1858acf60d55acf23810481609140d69992104ea48a054027466d4316a","windows":"763da1ff3ff567199417979a63ee2c0a089c3dc876973e9b12caf1dec9914f67"}},{"name":"ooda-settings","version":"1.4.0","lane":"ooda-os Core","tagline":"Unified system control center for openOODA desktop, network, security, hardware, health, and AI","intents":"settings,control-center,display,audio,network,security,hardware,theme,ai","verbs":"load,save,theme,screensaver,software,package,profile,network,connect,firewall,security,portal,hardware,drivers,ops,storage,boot,health,ai,panel,compositor,terminal,state,wizard,fonts,tui-apps,inspect,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"3d500c49af3f2b927d6a5b50bed5eda1b0420a17cef186b351e4044e8e0f68eb"}},{"name":"ooda-shell","version":"3.6.1","lane":"ooda-os Core","tagline":"Capability-bounded command shell with typed streaming pipes and zero-link shortcut dispatch","intents":"shell,repl,pipes,shortcuts,mux,tty,cli","verbs":"shopt,env,repl,shortcuts,resolve,history-fuzzy,jump,prompt-git,date,tty,clear,mux,reset,stty,tput,mcp,about","caps":["Bind","FsRead","FsWrite","Process","Sys","Env","Time","Rand","Alloc","Thread","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"os","sha256":{"openooda":"1d5b8babc9af1c66fff897cf8cdf8a41ca6f6a65c62e87e8c8597496ac6da498","linux":"2b455ce41bc0ce52551090904a19f185b77977cab668c6bef55c3437f272ee54","windows":"294cfc4668671aeb1fd021562dd941ca66aeaf14fde89150da5a3e823c6e0c0c"}},{"name":"ooda-sign","version":"0.8.1","lane":"Security & Mesh","tagline":"Signs software packages, install scripts, and releases with detached signatures","intents":"sign,verify,keygen,attest,sbom,cbom,audit,release","verbs":"sign,verify,keygen,token,ssl,dual-sign,dual-verify,dual-keygen,lms,quorum,cbom,attest,audit,history,trace,sbom,semver,status,inspect,about","caps":["FsRead","FsWrite","Process","Env","Time"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"6789649a59917cacfad1f97ef04fe1f216566665f4c1c19f3f2f4dadc4a999cd","linux":"481e359c272ff6043c07e8d04fdc638fd2f701c30960c7d9220e8a193b45a394","windows":"d538f632505a92114baf181c94b826dc201fbd6e4265b2add887bc23eda752bf"}},{"name":"ooda-simulation","version":"0.3.8","lane":"Games","tagline":"Deterministic 2D/3D/Voxel/6-DoF simulation, procgen, rollback netcode, and AI engine","intents":"engine,ecs,physics,render,procgen,rollback,netcode,voxel,6dof,simulation,ai,replay","verbs":"ecs,physics,render,procgen,netlock,mind,edit,verify-replay,asset-pack,about","caps":["FsRead","FsWrite","Process","Env"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"d90ed63d7312e9460e22151a844541bf27a3fb451a0411343137b3deaf3ffed5","linux":"81d20cfa714cf717fa17e8775d0205bd290018a484b7610015f8f71a290d1a43","windows":"8b5a648b01f20e06e138bd5899da0915d4fb05f0169c3a62f84cc723d49376c2"}},{"name":"ooda-ski","version":"0.1.5","lane":"Games","tagline":"Deterministic pure-.oo alpine slalom & endless downhill arcade game","intents":"game,ski,arcade,slalom,wayland","verbs":"play,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Thread"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"1705b7597ad40ab60db80a2b0912e5c7147086d3d49f41e9ea5817b943ee1dc7","linux":"0bb5a07414068c7522e0f188b86050b9966ecf264db2986f8e698ddf89234aed","windows":"e4bda1cd4af90ac0eb80681881441fc9cc88bdc6efb734c8dd6670b9ec2afc4e"}},{"name":"ooda-software","version":"0.17.1","lane":"Apps","tagline":"Desktop and CLI Software center with WebApp isolation, Bazaar/Flatpak blast-radius inspection, and sync","intents":"software,catalog,package,install,remove,upgrade,flatpak,webapp,blast-radius,sync","verbs":"search,info,install,remove,upgrade,sync,serve,games,flatpak,webapp,open,appimage,pkg,repo,updates,update-all,pin,unpin,hold,unhold,history,undo,rollback,arch,state,audit,catalog,theme,tui,gui,inspect,verify,install-desktop,packs,storage,win,lanes,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"89e81bda49c9a7d8faf57875263bb03f483c9b0297e633c7db2783d6543dbf4f","linux":"9e9411892726cd578eeffcf8b240a0877f56e1fd25aa30e9bb7bdf8d5940ab44","windows":"9a649f5b0ab1ddc3c950ba4304b0d55b778901cfcd997efe842130eb5f06dc62"}},{"name":"ooda-standard","version":"2.57.0","lane":"System & Dev","tagline":"Zero-Ambient-Authority Standard Library for openOODA (core, fs, net, sec, hw)","intents":"stdlib,standard,library,core,fs,net,sec,hw,capreg64","verbs":"about","caps":[],"deps":[],"targets":[],"linux":false,"win64":false,"tier":"toolchain","sha256":{}},{"name":"ooda-start","version":"0.21.7","lane":"ooda-os Core","tagline":"Pure-OCap PID 1 init manager, CapStore, CapCreds, TriggerGraph, empty-CSpace run, CausalLog, and system ops","intents":"pid1,init,cspace,capstore,capcreds,bless-boot,triggers,causal-log,service,logs,power,cron,clock,watch","verbs":"init,poweroff,reboot,boot,service,status,supervise,verify,inspect,export,start,theme,spawn-sec,capstore,creds,triggers,run,analyze,bless-boot,causal-log,logs,log,power,shutdown,cron,clock,watch,about","caps":["Process","FsRead","FsWrite","Env","Time","Rand"],"deps":["ooda-standard"],"targets":["openooda"],"linux":false,"win64":false,"openooda":true,"tier":"os","sha256":{"openooda":"788298b7826856562703843a1d4d0ba0731d1a7b2af46efe6ad4e2cda695b541"}},{"name":"ooda-studio","version":"0.7.3","lane":"Apps","tagline":"Pure-.oo IDE workbench with LSP panel and ooda-git-ui persona","intents":"ide,editor,lsp,workbench,git,tui","verbs":"ooda-studio,ooda-git-ui,inspect,render-project,record,theme,feedback,status,verify,about","caps":["FsRead","FsWrite","Process","Env","Frame"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"9ff218d1ab5b7ce167a3a5d30ba80b7c64f4f3b341e79550a9d4008b6cab25f0","linux":"9b566386fda9d1d9eda4152c37718614001ba26ab68301523d04dfab1a8bc66b","windows":"0721fca75adf903a5f63561f560f11a4ac40e2a0be50d9ef63ea8b1b683ca8bd"}},{"name":"ooda-terminal","version":"2.4.4","lane":"Apps","tagline":"Zero-trust native Wayland terminal with Paste-Guard, VT/OSC firewall, split panes/tabs, and graphics","intents":"terminal,shell,pty,vt500,tui,tabs,splits,graphics,osc133,gui","verbs":"run,pty-run,gui,tui-apps,theme-sync,theme,inspect,status,verify,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"f9eee862e90c157860d17cac18ca9b7510701b511f3c101a08239eef626bbf84","linux":"eee42fa2477a21807bb117249335282f65f607b0ea0cbc109a887cb4c5b72197","windows":"7d29d2e71001737180864960a114b81d8af53dc103ae0fadf49cd166180630d1"}},{"name":"ooda-theme","version":"1.6.0","lane":"ooda-os Core","tagline":"Verifiable OKLCH theme engine (41+ presets, 73 tokens), Studio TUI, 14-target fan-out, and RGB policy","intents":"theme,palette,tokens,oklch,apca,cvd,tui,wallpaper,rgb,policy","verbs":"theme,studio,rgb,pack,switch,wallpaper,list,tokens,current,preview,apply,prove,generate,uri,rollback,drift,audit,export,set,border,mode,glyph,fonts-gen,status,verify,inspect,mcp,feedback,about","caps":["FsRead","FsWrite","Process","Env","Time","Ffi"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"os","sha256":{"openooda":"755f407f3c3b79e5a047b94d2cf110389bb9a95c0976d683f742915427fca6db","linux":"4b9fee13b95a419516a490d8d19fa9c666a41120763236e34775d47e60b7945b","windows":"685c3bbe0ccd869488368e47fe2ac5ad8f088513f37658c71ca788752b5e3dc4"}},{"name":"ooda-tools","version":"0.5.7","lane":"System & Dev","tagline":"Consolidated data query, CSV, XML, template, codec, digest, grep, sort, diff, patch, and stream reader engine","intents":"data,jq,csv,xml,tmpl,base64,codec,sha256,hash,grep,sort,diff,patch,cat,less,tee,man,md,head,tail","verbs":"jq,csv,xml,tmpl,base64,codec,sha256,hash,grep,sort,diff,patch,cat,less,tee,man,md,head,tail,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Time","Rand"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"2064d42d50fb221448e27ed2fa199dd3db1da632bd20fc58837f7b430e191df8","linux":"c16a729e803cb6d170e8d45525bd1e2eb5f63465556a27d8888578849ccf4bee","windows":"545240af7bb5d41dfc1f8ff7879f58a6c29c3c84d1dd904268d3d61e00d52278"}},{"name":"ooda-vault","version":"0.8.3","lane":"Security & Mesh","tagline":"TPM2/Shamir encrypted secret vault, cryptographic shredder, and PII/secret redactor","intents":"vault,secrets,tpm2,shamir,redact,pii,shred,hsm,attest","verbs":"vault,redact,get,put,list,rotate,shred,tpm-seal,tpm-attest,tpm-verify,scan,guard,taint,handle,subst,hsm-gen,hsm-sign,hsm-verify,hsm-blind-put,hsm-blind-get,hsm-lms-step,status,verify,inspect,about","caps":["FsRead","FsWrite","Process","Env","Rand"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"6fb02a8bc954100bec8658be338f98657de576235416cfa4f126487a6116870c","linux":"b56254e4905d13025700b5986abb8f0ba38e3688e2d93781e2202e7fbb67002c","windows":"2dc003f39d79bd1316e0fcbd1898aa98e1362ff637cd909b9f59c65488cf3aa6"}},{"name":"ooda-verify","version":"1.10.2","lane":"Security & Mesh","tagline":"Canonical 8-Hat Zero-Trust Capability-Attenuated OODA Verification & Debugger Host","intents":"verify,audit,debug,trace,replay,boundary,portability,falsify,shape","verbs":"status,verify,inspect,scan,receipt,boundary,portability,card-check,proof,falsify,graph,repro,live,reactive,theme,about,white,gray,blue,purple,green,black,red,yellow,cycle,dbg,trace,replay,mem-gate,seal-lint","caps":["FsRead","FsWrite","Env","Process"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"toolchain","sha256":{"openooda":"6496e4e2cfef5eab769436a513c39b472ad7287a810ae93f826d0a406c3df92a","linux":"de7efcbc1a2fb4a5ecd54794cc22f08f0776d22d770d689512aa0749d693db9f","windows":"0c63e93366126ce073a51177008759878ea4c1c064c0bb9333f571c703872190"}},{"name":"ooda-version","version":"0.3.4","lane":"System & Dev","tagline":"Native pure-.oo Git-compatible object-store VCS with signed commits and smart-HTTP","intents":"vcs,git,version,commit,diff,log,branch,tag,clone,fetch,push","verbs":"git,status,verify,inspect,about,init,hash-object,cat-file,diff,add,commit,log,branch,tag,clone,fetch,push,verify-commit","caps":["FsRead","FsWrite","Net","Tcp","Process","Env","Time"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"a7eb999dc4db9e3e0654a07d703fb8a0bc7f363dee8bae9e2908fa1b33a19a8c","linux":"5a430be84788284dbb44ddcb4c36afe60be18352e8751f088173501df529ac97","windows":"9711186dfae7309b65d10e54fe66c5f80e1567e0178aa9c63452a79efdbbd25a"}},{"name":"ooda-voxel","version":"0.3.5","lane":"Games","tagline":"Original 3D Voxel Sandbox, 144+ Hz Arena FPS & Co-op Raid Shooter","intents":"voxel,sandbox,arena,raid,pqc,fps,3d,world-gen","verbs":"play,sandbox,arena,raid,world-gen,edit,replay,feedback,about","caps":["FsRead","FsWrite","Fs","Process","Env","Ffi","Time","Alloc"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"2d781cfb716f96220793572ff498f9a258b7bd1d6dab0c6a8dd927e17e66fbbc","linux":"698941febcd0dda6b2d22882a2f75b4eb776f4bf67bf82089ead2b9ccacf5980","windows":"f484e68dff91c53204b8cfd9483b71679776e7b72c40f3823bdadd08718e03b2"}},{"name":"ooda-web","version":"0.8.6","lane":"System & Dev","tagline":"Capability-bounded HTTP, WebSocket, GraphQL, CDN, and gateway CLI","intents":"openooda,system,ooda-web,http,ws,gql,serve,gateway,cdn","verbs":"curl,wget,wget2,fetch,hpack,ws,gql,serve,gateway,cdn,status,verify,inspect,about,theme","caps":["Net","Tcp","Bind","FsRead","FsWrite","Process","Time","Env"],"deps":["ooda-standard"],"targets":["openooda","linux","windows"],"linux":true,"win64":true,"openooda":true,"tier":"standalone","sha256":{"openooda":"51a2cb6db26cc6d1b287ab642664555894d668faee3e3e8483338db7ad1e0883","linux":"dbcd541350f1b1f6b2125caf341b0f60fbc27dc07c9c449fab443950613b1823","windows":"236293cd53b8abac067c81837721eb7ef8a48b66557b0ae97d5e74c356e6e5cc"}}];
  const HUB = "https://github.com/openOODA/install/releases/download/hub";
  const ALIAS = { "ooda-package": "pkg", "ooda-language": "lsp", "ooda-bridge": "mcp", "ooda-sign": "sign", "ooda-os": "os", "ooda-engine": "infer", "ooda-frame": "frame", "ooda-software": "software", "ooda-theme": "theme", "ooda-tools": "tool" };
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
    { name: "Stealth Mesh & Security", desc: "Zero-trust networking, encrypted vault, signing & AI inference.", items: ["ooda-connect", "ooda-vault", "ooda-sign", "ooda-engine"] },
    { name: "Arcade & Engine Pack", desc: "Pure-.oo deterministic engine and native games.", items: ["ooda-simulation", "ooda-voxel", "ooda-capella", "ooda-island", "ooda-parcel", "ooda-ski"] }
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
              '<strong>Version:</strong> ' + esc(p.version || "—") + '<br>' +
              '<strong>Category:</strong> ' + esc(p.lane) + '<br>' +
              '<strong>Targets:</strong> ' + esc((p.targets || []).join(", ") || "—") + '<br>' +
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
