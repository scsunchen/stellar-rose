/**
 * WebGL 渲染器（Av）
 *
 * 来源：vendor/rose-stage.js 的共享闭包；保留压缩符号以便回溯。
 * 本文件由 scripts/build-kernel.mjs 按顺序拼回同一闭包，不是独立 ESM。
 */
var Av = class {
  constructor(e = {}) {
    let {
      canvas: t = Zh(),
      context: i = null,
      depth: r = !0,
      stencil: a = !1,
      alpha: n = !1,
      antialias: s = !1,
      premultipliedAlpha: o = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: c = "default",
      failIfMajorPerformanceCaveat: h = !1,
      reversedDepthBuffer: d = !1,
      outputBufferType: u = Kt,
    } = e
    this.isWebGLRenderer = !0
    let p
    if (i !== null) {
      if (typeof WebGLRenderingContext < "u" && i instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.")
      p = i.getContextAttributes().alpha
    } else p = n
    let m = u,
      _ = new Set([Xn, Wn, Vn]),
      g = new Set([Kt, ui, Xr, vr, kn, Gn]),
      f = new Uint32Array(4),
      E = new Int32Array(4),
      b = { textures: [], min: [], max: [], resolution: [] },
      y = null,
      T = null,
      A = [],
      v = [],
      M = null
    ;((this.domElement = t),
      (this.debug = { checkShaderErrors: !0, diagnostics: { keywords: !1 }, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = wi),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1))
    let C = this,
      B = !1,
      L = null,
      z = null,
      j = null,
      P = null
    this._outputColorSpace = Zt
    let R = 0,
      W = 0,
      I = null,
      J = -1,
      k = null,
      X = new ut(),
      $ = new ut(),
      ve = null,
      Z = new Ye(0),
      ee = 0,
      me = t.width,
      be = t.height,
      Ee = 1,
      ne = null,
      Oe = null,
      Ge = new ut(0, 0, me, be),
      Re = new ut(0, 0, me, be),
      gt = !1,
      vt = new rn(),
      st = new Fu(),
      et = !1,
      Ot = !1,
      Ct = new dt(),
      rt = new F(),
      _t = new ut(),
      Pt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
      Nt = !1
    function zt() {
      return I === null ? Ee : 1
    }
    let O = i
    function Tt(S, D) {
      return t.getContext(S, D)
    }
    let We, ct, ue, Xe, Me, Ne, ot, w, x, H, ie, K, se, le, U, Q, ge, N, Y, te, ae, de, ce
    try {
      let S = {
        alpha: !0,
        depth: r,
        stencil: a,
        antialias: s,
        premultipliedAlpha: o,
        preserveDrawingBuffer: l,
        powerPreference: c,
        failIfMajorPerformanceCaveat: h,
      }
      if (
        ("setAttribute" in t && t.setAttribute("data-engine", "three.js r187"),
        t.addEventListener("webglcontextlost", Ie, !1),
        t.addEventListener("webglcontextrestored", Pe, !1),
        t.addEventListener("webglcontextcreationerror", Ve, !1),
        O === null)
      ) {
        let D = "webgl2"
        if (((O = Tt(D, S)), O === null))
          throw Tt(D)
            ? new Error(
                "THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.",
              )
            : new Error("THREE.WebGLRenderer: Error creating WebGL context.")
      }
      Te()
    } catch (S) {
      throw (
        t.removeEventListener("webglcontextlost", Ie, !1),
        t.removeEventListener("webglcontextrestored", Pe, !1),
        t.removeEventListener("webglcontextcreationerror", Ve, !1),
        Le("WebGLRenderer: " + S.message),
        S
      )
    }
    function Te() {
      ;((We = new Pm(O)),
        We.init(),
        (ae = new vv(O, We)),
        (ct = new xm(O, We, e, ae)),
        (ue = new mv(O, We)),
        ct.reversedDepthBuffer && d && ue.buffers.depth.setReversed(!0),
        (z = O.createFramebuffer()),
        (j = O.createFramebuffer()),
        (P = O.createFramebuffer()),
        (Xe = new Dm(O)),
        (Me = new tv()),
        (Ne = new gv(O, We, ue, Me, ct, ae, Xe)),
        (ot = new Cm(C)),
        (w = new Id(O)),
        (de = new vm(O, w)),
        (x = new Nm(O, w, Xe, de)),
        (H = new Um(O, x, w, de, Xe)),
        (N = new Im(O, ct, Ne)),
        (U = new Sm(Me)),
        (ie = new ev(C, ot, We, ct, de, U)),
        (K = new Ev(C, Me)),
        (se = new rv()),
        (le = new cv(We)),
        (ge = new gm(C, ot, ue, H, p, o)),
        (Q = new fv(C, H, ct)),
        (ce = new bv(O, Xe, ct, ue)),
        (Y = new _m(O, We, Xe)),
        (te = new Lm(O, We, Xe)),
        (Xe.programs = ie.programs),
        (C.capabilities = ct),
        (C.extensions = We),
        (C.properties = Me),
        (C.renderLists = se),
        (C.shadowMap = Q),
        (C.state = ue),
        (C.info = Xe))
    }
    m !== Kt && (M = new Fm(m, t.width, t.height, s, r, a))
    let re = new Mv(C, O)
    ;((this.xr = re),
      (this.getContext = function () {
        return O
      }),
      (this.getContextAttributes = function () {
        return O.getContextAttributes()
      }),
      (this.forceContextLoss = function () {
        let S = We.get("WEBGL_lose_context")
        S && S.loseContext()
      }),
      (this.forceContextRestore = function () {
        let S = We.get("WEBGL_lose_context")
        S && S.restoreContext()
      }),
      (this.getPixelRatio = function () {
        return Ee
      }),
      (this.setPixelRatio = function (S) {
        S !== void 0 && ((Ee = S), this.setSize(me, be, !1))
      }),
      (this.getSize = function (S) {
        return S.set(me, be)
      }),
      (this.setSize = function (S, D, q = !0) {
        if (re.isPresenting) {
          Ce("WebGLRenderer: Can't change size while VR device is presenting.")
          return
        }
        ;((me = S),
          (be = D),
          (t.width = Math.floor(S * Ee)),
          (t.height = Math.floor(D * Ee)),
          q === !0 && ((t.style.width = S + "px"), (t.style.height = D + "px")),
          M !== null && M.setSize(t.width, t.height),
          this.setViewport(0, 0, S, D))
      }),
      (this.getDrawingBufferSize = function (S) {
        return S.set(me * Ee, be * Ee).floor()
      }),
      (this.setDrawingBufferSize = function (S, D, q) {
        ;((me = S),
          (be = D),
          (Ee = q),
          (t.width = Math.floor(S * q)),
          (t.height = Math.floor(D * q)),
          this.setViewport(0, 0, S, D))
      }),
      (this.setEffects = function (S) {
        if (m === Kt) {
          Le(
            "WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.",
          )
          return
        }
        if (S) {
          for (let D = 0; D < S.length; D++)
            if (S[D].isOutputPass === !0) {
              Ce(
                "WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.",
              )
              break
            }
        }
        M.setEffects(S || [])
      }),
      (this.getCurrentViewport = function (S) {
        return S.copy(X)
      }),
      (this.getViewport = function (S) {
        return S.copy(Ge)
      }),
      (this.setViewport = function (S, D, q, V) {
        ;(S.isVector4 ? Ge.set(S.x, S.y, S.z, S.w) : Ge.set(S, D, q, V),
          ue.viewport(X.copy(Ge).multiplyScalar(zt()).round()))
      }),
      (this.getScissor = function (S) {
        return S.copy(Re)
      }),
      (this.setScissor = function (S, D, q, V) {
        ;(S.isVector4 ? Re.set(S.x, S.y, S.z, S.w) : Re.set(S, D, q, V),
          ue.scissor($.copy(Re).multiplyScalar(zt()).round()))
      }),
      (this.getScissorTest = function () {
        return gt
      }),
      (this.setScissorTest = function (S) {
        ue.setScissorTest((gt = S))
      }),
      (this.setOpaqueSort = function (S) {
        ne = S
      }),
      (this.setTransparentSort = function (S) {
        Oe = S
      }),
      (this.getClearColor = function (S) {
        return S.copy(ge.getClearColor())
      }),
      (this.setClearColor = function () {
        ge.setClearColor(...arguments)
      }),
      (this.getClearAlpha = function () {
        return ge.getClearAlpha()
      }),
      (this.setClearAlpha = function () {
        ge.setClearAlpha(...arguments)
      }),
      (this.clear = function (S = !0, D = !0, q = !0) {
        let V = 0
        if (S) {
          let G = !1
          if (I !== null) {
            let oe = I.texture.format
            G = _.has(oe)
          }
          if (G) {
            let oe = I.texture.type,
              pe = g.has(oe),
              he = ge.getClearColor(),
              _e = ge.getClearAlpha(),
              we = he.r,
              ke = he.g,
              je = he.b
            pe
              ? ((f[0] = we),
                (f[1] = ke),
                (f[2] = je),
                (f[3] = _e),
                O.clearBufferuiv(O.COLOR, 0, f))
              : ((E[0] = we), (E[1] = ke), (E[2] = je), (E[3] = _e), O.clearBufferiv(O.COLOR, 0, E))
          } else V |= O.COLOR_BUFFER_BIT
        }
        ;(D && ((V |= O.DEPTH_BUFFER_BIT), this.state.buffers.depth.setMask(!0)),
          q && ((V |= O.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          V !== 0 && O.clear(V))
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1)
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1)
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0)
      }),
      (this.setNodesHandler = function (S) {
        ;(S.setRenderer(this), (L = S))
      }),
      (this.dispose = function () {
        ;(t.removeEventListener("webglcontextlost", Ie, !1),
          t.removeEventListener("webglcontextrestored", Pe, !1),
          t.removeEventListener("webglcontextcreationerror", Ve, !1),
          ge.dispose(),
          se.dispose(),
          le.dispose(),
          Ne.dispose(),
          Me.dispose(),
          ot.dispose(),
          H.dispose(),
          x.dispose(),
          de.dispose(),
          ce.dispose(),
          ie.dispose(),
          re.dispose(),
          re.removeEventListener("sessionstart", Kc),
          re.removeEventListener("sessionend", Zc),
          cr.stop())
      }))
    function Ie(S) {
      ;(S.preventDefault(), Jo("WebGLRenderer: Context Lost."), (B = !0))
    }
    function Pe() {
      ;(Jo("WebGLRenderer: Context Restored."), (B = !1))
      let S = Xe.autoReset,
        D = Q.enabled,
        q = Q.autoUpdate,
        V = Q.needsUpdate,
        G = Q.type
      ;(Te(),
        (Xe.autoReset = S),
        (Q.enabled = D),
        (Q.autoUpdate = q),
        (Q.needsUpdate = V),
        (Q.type = G))
    }
    function Ve(S) {
      Le("WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage)
    }
    function xe(S) {
      let D = S.target
      ;(D.removeEventListener("dispose", xe), at(D))
    }
    function at(S) {
      ;(nt(S), Me.remove(S))
    }
    function nt(S) {
      let D = Me.get(S).programs
      D !== void 0 &&
        (D.forEach(function (q) {
          ie.releaseProgram(q)
        }),
        S.isShaderMaterial && ie.releaseShaderCache(S))
    }
    this.renderBufferDirect = function (S, D, q, V, G, oe) {
      D === null && (D = Pt)
      let pe = G.isMesh && G.matrixWorld.determinantAffine() < 0,
        he = w0(S, D, q, V, G)
      ue.setMaterial(V, pe)
      let _e = q.index,
        we = 1
      if (V.wireframe === !0) {
        if (((_e = x.getWireframeAttribute(q)), _e === void 0)) return
        we = 2
      }
      let ke = q.drawRange,
        je = q.attributes.position,
        Se = ke.start * we,
        Ke = (ke.start + ke.count) * we
      ;(oe !== null &&
        ((Se = Math.max(Se, oe.start * we)), (Ke = Math.min(Ke, (oe.start + oe.count) * we))),
        _e !== null
          ? ((Se = Math.max(Se, 0)), (Ke = Math.min(Ke, _e.count)))
          : je != null && ((Se = Math.max(Se, 0)), (Ke = Math.min(Ke, je.count))))
      let xt = Ke - Se
      if (xt < 0 || xt === 1 / 0) return
      de.setup(G, V, he, q, _e)
      let $e,
        Qe = Y
      if ((_e !== null && (($e = w.get(_e)), (Qe = te), Qe.setIndex($e)), G.isMesh))
        V.wireframe === !0
          ? (ue.setLineWidth(V.wireframeLinewidth * zt()), Qe.setMode(O.LINES))
          : Qe.setMode(O.TRIANGLES)
      else if (G.isLine) {
        let ht = V.linewidth
        ;(ht === void 0 && (ht = 1),
          ue.setLineWidth(ht * zt()),
          G.isLineSegments
            ? Qe.setMode(O.LINES)
            : G.isLineLoop
              ? Qe.setMode(O.LINE_LOOP)
              : Qe.setMode(O.LINE_STRIP))
      } else G.isPoints ? Qe.setMode(O.POINTS) : G.isSprite && Qe.setMode(O.TRIANGLES)
      if (G.isBatchedMesh)
        if (We.get("WEBGL_multi_draw"))
          Qe.renderMultiDraw(G._multiDrawStarts, G._multiDrawCounts, G._multiDrawCount)
        else {
          let ht = G._multiDrawStarts,
            ye = G._multiDrawCounts,
            kt = G._multiDrawCount,
            hr = _e ? w.get(_e).bytesPerElement : 1,
            ur = Me.get(V).currentProgram.getUniforms()
          for (let Ft = 0; Ft < kt; Ft++)
            (ur.setValue(O, "_gl_DrawID", Ft), Qe.render(ht[Ft] / hr, ye[Ft]))
        }
      else if (G.isInstancedMesh) Qe.renderInstances(Se, xt, G.count)
      else if (q.isInstancedBufferGeometry) {
        let ht = q._maxInstanceCount !== void 0 ? q._maxInstanceCount : 1 / 0,
          ye = Math.min(q.instanceCount, ht)
        Qe.renderInstances(Se, xt, ye)
      } else Qe.render(Se, xt)
    }
    function Yc(S, D, q, V) {
      ;(L !== null && S.isNodeMaterial && L.setObject(V, S),
        et === !0 && U.setState(S, q, !1),
        S.transparent === !0 && S.side === Yt && S.forceSinglePass === !1
          ? ((S.side = Ht),
            (S.needsUpdate = !0),
            ya(S, D, V),
            (S.side = tr),
            (S.needsUpdate = !0),
            ya(S, D, V),
            (S.side = Yt))
          : ya(S, D, V))
    }
    ;((this.compile = function (S, D, q = null) {
      ;(q === null && (q = S),
        L !== null && L.renderStart(S, D, q),
        (T = le.get(q)),
        T.init(D),
        v.push(T),
        q.traverseVisible(function (G) {
          G.isLight && G.layers.test(D.layers) && (T.pushLight(G), G.castShadow && T.pushShadow(G))
        }),
        S !== q &&
          S.traverseVisible(function (G) {
            G.isLight &&
              G.layers.test(D.layers) &&
              (T.pushLight(G), G.castShadow && T.pushShadow(G))
          }),
        T.setupLights(),
        L !== null && L.updateLights(T.state.lightsArray),
        (Ot = this.localClippingEnabled),
        (et = U.init(this.clippingPlanes, Ot)),
        et === !0 && U.setGlobalState(this.clippingPlanes, D),
        L !== null && Q.render(T.state.shadowsArray, q, D))
      let V = new Set()
      return (
        S.traverse(function (G) {
          if (!(G.isMesh || G.isPoints || G.isLine || G.isSprite)) return
          let oe = G.material
          if (oe)
            if (Array.isArray(oe))
              for (let pe = 0; pe < oe.length; pe++) {
                let he = oe[pe]
                ;(Yc(he, q, D, G), V.add(he))
              }
            else (Yc(oe, q, D, G), V.add(oe))
        }),
        (T = v.pop()),
        L !== null && L.renderEnd(),
        V
      )
    }),
      (this.compileAsync = function (S, D, q = null) {
        let V = this.compile(S, D, q)
        return new Promise((G) => {
          function oe() {
            if (
              (V.forEach(function (pe) {
                let he = Me.get(pe).currentProgram
                ;(he === void 0 || he.isReady()) && V.delete(pe)
              }),
              V.size === 0)
            ) {
              G(S)
              return
            }
            setTimeout(oe, 10)
          }
          We.get("KHR_parallel_shader_compile") !== null ? oe() : setTimeout(oe, 10)
        })
      }))
    let xo = null
    function b0(S) {
      xo && xo(S)
    }
    function Kc() {
      cr.stop()
    }
    function Zc() {
      cr.start()
    }
    let cr = new $l()
    ;(cr.setAnimationLoop(b0),
      typeof self < "u" && cr.setContext(self),
      (this.setAnimationLoop = function (S) {
        ;((xo = S), re.setAnimationLoop(S), S === null ? cr.stop() : cr.start())
      }),
      re.addEventListener("sessionstart", Kc),
      re.addEventListener("sessionend", Zc),
      (this.render = function (S, D) {
        if (D !== void 0 && D.isCamera !== !0) {
          Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.")
          return
        }
        if (B === !0) return
        L !== null && L.renderStart(S, D)
        let q = re.enabled === !0 && re.isPresenting === !0,
          V = M !== null && (I === null || q) && M.begin(C, I)
        if (
          (S.matrixWorldAutoUpdate === !0 && S.updateMatrixWorld(),
          D.parent === null && D.matrixWorldAutoUpdate === !0 && D.updateMatrixWorld(),
          re.enabled === !0 &&
            re.isPresenting === !0 &&
            (M === null || M.isCompositing() === !1) &&
            (re.cameraAutoUpdate === !0 && re.updateCamera(D), (D = re.getCamera())),
          S.isScene === !0 && S.onBeforeRender(C, S, D, I),
          (T = le.get(S, v.length)),
          T.init(D),
          (T.state.textureUnits = Ne.getTextureUnits()),
          v.push(T),
          Ct.multiplyMatrices(D.projectionMatrix, D.matrixWorldInverse),
          D.isArrayCamera
            ? st.setFromArrayCamera(D)
            : vt.setFromProjectionMatrix(Ct, ti, D.reversedDepth),
          (Ot = this.localClippingEnabled),
          (et = U.init(this.clippingPlanes, Ot)),
          (y = se.get(S, A.length)),
          y.init(),
          A.push(y),
          this.info.render.frame++,
          re.enabled === !0 && re.isPresenting === !0)
        ) {
          let oe = C.xr.getDepthSensingMesh()
          oe !== null && So(oe, D, -1 / 0, C.sortObjects)
        }
        ;(So(S, D, 0, C.sortObjects),
          y.finish(),
          L !== null && L.updateLights(T.state.lightsArray),
          C.sortObjects === !0 && y.sort(ne, Oe),
          (Nt = re.enabled === !1 || re.isPresenting === !1 || re.hasDepthSensing() === !1),
          Nt && ge.addToRenderList(y, S),
          this.info.autoReset === !0 && this.info.reset(),
          et === !0 && U.beginShadows())
        let G = T.state.shadowsArray
        if ((Q.render(G, S, D), et === !0 && U.endShadows(), (V && M.hasRenderPass()) === !1)) {
          let oe = y.opaque,
            pe = y.transmissive
          if ((T.setupLights(), D.isArrayCamera)) {
            let he = D.cameras
            if (pe.length > 0)
              for (let _e = 0, we = he.length; _e < we; _e++) {
                let ke = he[_e]
                $c(oe, pe, S, ke)
              }
            Nt && ge.render(S)
            for (let _e = 0, we = he.length; _e < we; _e++) {
              let ke = he[_e]
              Jc(y, S, ke, ke.viewport)
            }
          } else (pe.length > 0 && $c(oe, pe, S, D), Nt && ge.render(S), Jc(y, S, D))
        }
        ;(I !== null &&
          W === 0 &&
          (Ne.updateMultisampleRenderTarget(I), Ne.updateRenderTargetMipmap(I)),
          V && M.end(C),
          S.isScene === !0 && S.onAfterRender(C, S, D),
          de.resetDefaultState(),
          (J = -1),
          (k = null),
          v.pop(),
          v.length > 0
            ? ((T = v[v.length - 1]),
              Ne.setTextureUnits(T.state.textureUnits),
              et === !0 && U.setGlobalState(C.clippingPlanes, T.state.camera))
            : (T = null),
          A.pop(),
          A.length > 0 ? (y = A[A.length - 1]) : (y = null),
          L !== null && L.renderEnd())
      }))
    function So(S, D, q, V) {
      if (S.visible === !1) return
      if (S.layers.test(D.layers)) {
        if (S.isGroup) q = S.renderOrder
        else if (S.isLOD) S.autoUpdate === !0 && S.update(D)
        else if (S.isLight) (T.pushLight(S), S.castShadow && T.pushShadow(S))
        else if (S.isSprite) {
          let oe = D.isArrayCamera ? st : vt
          if (!S.frustumCulled || S.intersectsFrustum(oe)) {
            V && _t.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct)
            let pe = H.update(S),
              he = S.material
            he.visible && y.push(S, pe, he, q, _t.z, null, D)
          }
        } else if (S.isMesh || S.isLine || S.isPoints) {
          let oe = D.isArrayCamera ? st : vt
          if (!S.frustumCulled || S.intersectsFrustum(oe)) {
            let pe = H.update(S),
              he = S.material
            if (
              (V &&
                (S.boundingSphere !== void 0
                  ? (S.boundingSphere === null && S.computeBoundingSphere(),
                    _t.copy(S.boundingSphere.center))
                  : (pe.boundingSphere === null && pe.computeBoundingSphere(),
                    _t.copy(pe.boundingSphere.center)),
                _t.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),
              Array.isArray(he))
            ) {
              let _e = pe.groups
              for (let we = 0, ke = _e.length; we < ke; we++) {
                let je = _e[we],
                  Se = he[je.materialIndex]
                Se && Se.visible && y.push(S, pe, Se, q, _t.z, je, D)
              }
            } else he.visible && y.push(S, pe, he, q, _t.z, null, D)
          }
        }
      }
      let G = S.children
      for (let oe = 0, pe = G.length; oe < pe; oe++) So(G[oe], D, q, V)
    }
    function Jc(S, D, q, V) {
      let { opaque: G, transmissive: oe, transparent: pe } = S
      ;(T.setupLightsView(q),
        et === !0 && U.setGlobalState(C.clippingPlanes, q),
        V && ue.viewport(X.copy(V)),
        G.length > 0 && En(G, D, q),
        oe.length > 0 && En(oe, D, q),
        pe.length > 0 && En(pe, D, q),
        ue.buffers.depth.setTest(!0),
        ue.buffers.depth.setMask(!0),
        ue.buffers.color.setMask(!0),
        ue.setPolygonOffset(!1))
    }
    function $c(S, D, q, V) {
      if ((q.isScene === !0 ? q.overrideMaterial : null) !== null) return
      if (T.state.transmissionRenderTarget[V.id] === void 0) {
        let je = We.has("EXT_color_buffer_half_float") || We.has("EXT_color_buffer_float")
        T.state.transmissionRenderTarget[V.id] = new Vt(1, 1, {
          generateMipmaps: !0,
          type: je ? pi : Kt,
          minFilter: hi,
          samples: Math.max(4, ct.samples),
          stencilBuffer: a,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          storeMultisampledDepthBuffer: !1,
          storeMultisampledStencilBuffer: !1,
          colorSpace: He.workingColorSpace,
        })
      }
      let G = T.state.transmissionRenderTarget[V.id],
        oe = V.viewport || X
      G.setSize(oe.z * C.transmissionResolutionScale, oe.w * C.transmissionResolutionScale)
      let pe = C.getRenderTarget(),
        he = C.getActiveCubeFace(),
        _e = C.getActiveMipmapLevel()
      ;(C.setRenderTarget(G),
        C.getClearColor(Z),
        (ee = C.getClearAlpha()),
        ee < 1 && C.setClearColor(16777215, 0.5),
        C.clear(),
        Nt && ge.render(q))
      let we = C.toneMapping
      C.toneMapping = wi
      let ke = V.viewport
      if (
        (V.viewport !== void 0 && (V.viewport = void 0),
        T.setupLightsView(V),
        et === !0 && U.setGlobalState(C.clippingPlanes, V),
        En(S, q, V),
        Ne.updateMultisampleRenderTarget(G),
        Ne.updateRenderTargetMipmap(G),
        We.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let je = !1
        for (let Se = 0, Ke = D.length; Se < Ke; Se++) {
          let xt = D[Se],
            { object: $e, geometry: Qe, material: ht, group: ye } = xt
          if (ht.side === Yt && $e.layers.test(V.layers)) {
            let kt = ht.side
            ;((ht.side = Ht),
              (ht.needsUpdate = !0),
              Qc($e, q, V, Qe, ht, ye),
              (ht.side = kt),
              (ht.needsUpdate = !0),
              (je = !0))
          }
        }
        je === !0 && (Ne.updateMultisampleRenderTarget(G), Ne.updateRenderTargetMipmap(G))
      }
      ;(C.setRenderTarget(pe, he, _e),
        C.setClearColor(Z, ee),
        ke !== void 0 && (V.viewport = ke),
        (C.toneMapping = we))
    }
    function En(S, D, q) {
      let V = D.isScene === !0 ? D.overrideMaterial : null
      for (let G = 0, oe = S.length; G < oe; G++) {
        let pe = S[G],
          { object: he, geometry: _e, group: we } = pe,
          ke = pe.material
        ;(ke.allowOverride === !0 && V !== null && (ke = V),
          he.layers.test(q.layers) && Qc(he, D, q, _e, ke, we))
      }
    }
    function Qc(S, D, q, V, G, oe) {
      ;(L !== null && G.isNodeMaterial && L.setObject(S, G),
        S.onBeforeRender(C, D, q, V, G, oe),
        S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse, S.matrixWorld),
        S.normalMatrix.getNormalMatrix(S.modelViewMatrix),
        G.onBeforeRender(C, D, q, V, S, oe),
        G.transparent === !0 && G.side === Yt && G.forceSinglePass === !1
          ? ((G.side = Ht),
            (G.needsUpdate = !0),
            C.renderBufferDirect(q, D, V, G, S, oe),
            (G.side = tr),
            (G.needsUpdate = !0),
            C.renderBufferDirect(q, D, V, G, S, oe),
            (G.side = Yt))
          : C.renderBufferDirect(q, D, V, G, S, oe),
        S.onAfterRender(C, D, q, V, G, oe))
    }
    function eh(S) {
      let D = 0
      for (let q of S) q.texture !== null && D++
      return D
    }
    function ya(S, D, q) {
      D.isScene !== !0 && (D = Pt)
      let V = Me.get(S),
        G = T.state.lights,
        oe = T.state.shadowsArray,
        pe = G.state.version,
        he = ie.getParameters(S, G.state, oe, D, q, T.state.lightProbeGridArray),
        _e = ie.getProgramCacheKey(he),
        we = V.programs
      ;((V.environment =
        S.isMeshStandardMaterial || S.isMeshLambertMaterial || S.isMeshPhongMaterial
          ? D.environment
          : null),
        (V.fog = D.fog))
      let ke =
        S.isMeshStandardMaterial ||
        (S.isMeshLambertMaterial && !S.envMap) ||
        (S.isMeshPhongMaterial && !S.envMap)
      ;((V.envMap = ot.get(S.envMap || V.environment, ke)),
        (V.envMapRotation =
          V.environment !== null && S.envMap === null ? D.environmentRotation : S.envMapRotation),
        we === void 0 &&
          (S.addEventListener("dispose", xe),
          (we = new Map()),
          (V.programs = we),
          (V.programVariants = new Map())))
      let je = we.get(_e)
      if (je !== void 0) {
        if (V.currentProgram === je && V.lightsStateVersion === pe) return (ih(S, he), je)
      } else
        ((he.uniforms = ie.getUniforms(S)),
          L !== null && S.isNodeMaterial && L.build(S, q, he),
          S.onBeforeCompile(he, C),
          (je = ie.acquireProgram(he, _e)),
          we.set(_e, je),
          (V.uniforms = he.uniforms))
      let Se = V.uniforms
      return (
        ((!S.isShaderMaterial && !S.isRawShaderMaterial) || S.clipping === !0) &&
          (Se.clippingPlanes = U.uniform),
        ih(S, he),
        (V.needsLights = R0(S)),
        (V.lightsStateVersion = pe),
        V.needsLights &&
          ((Se.ambientLightColor.value = G.state.ambient),
          (Se.lightProbe.value = G.state.probe),
          (Se.sunLights.value = G.state.sun),
          (Se.sunLightShadows.value = G.state.sunShadow),
          (Se.directionalLights.value = G.state.directional),
          (Se.directionalLightShadows.value = G.state.directionalShadow),
          (Se.spotLights.value = G.state.spot),
          (Se.spotLightShadows.value = G.state.spotShadow),
          (Se.rectAreaLights.value = G.state.rectArea),
          (Se.ltc_1.value = G.state.rectAreaLTC1),
          (Se.ltc_2.value = G.state.rectAreaLTC2),
          (Se.pointLights.value = G.state.point),
          (Se.pointLightShadows.value = G.state.pointShadow),
          (Se.hemisphereLights.value = G.state.hemi),
          (Se.sunShadowMatrix.value = G.state.sunShadowMatrix),
          (Se.sunShadowCascade.value = G.state.sunShadowCascade),
          (Se.directionalShadowMatrix.value = G.state.directionalShadowMatrix),
          (Se.spotLightMatrix.value = G.state.spotLightMatrix),
          (Se.spotLightMap.value = G.state.spotLightMap),
          (Se.pointShadowMatrix.value = G.state.pointShadowMatrix)),
        (V.numLightProbeGrids = eh(T.state.lightProbeGridArray)),
        (V.currentProgram = je),
        (V.uniformsList = null),
        je
      )
    }
    function T0(S, D, q, V, G) {
      let oe = Me.get(S),
        pe = oe.currentProgram.id + "," + V + "," + G,
        he = oe.programVariants.get(pe)
      return (
        he === void 0
          ? ((he = ya(S, D, q)), oe.programVariants.set(pe, he))
          : ((oe.currentProgram = he),
            (oe.uniformsList = null),
            (oe.outputColorSpace = V),
            (oe.toneMapping = G)),
        he
      )
    }
    function th(S) {
      if (S.uniformsList === null) {
        let D = S.currentProgram.getUniforms()
        S.uniformsList = dn.seqWithValue(D.seq, S.uniforms)
      }
      return S.uniformsList
    }
    function ih(S, D) {
      let q = Me.get(S)
      ;((q.outputColorSpace = D.outputColorSpace),
        (q.batching = D.batching),
        (q.batchingColor = D.batchingColor),
        (q.instancing = D.instancing),
        (q.instancingColor = D.instancingColor),
        (q.instancingMorph = D.instancingMorph),
        (q.skinning = D.skinning),
        (q.morphTargets = D.morphTargets),
        (q.morphNormals = D.morphNormals),
        (q.morphColors = D.morphColors),
        (q.morphTargetsCount = D.morphTargetsCount),
        (q.numClippingPlanes = D.numClippingPlanes),
        (q.numIntersection = D.numClipIntersection),
        (q.vertexAlphas = D.vertexAlphas),
        (q.vertexTangents = D.vertexTangents),
        (q.toneMapping = D.toneMapping))
    }
    function w0(S, D, q, V, G) {
      ;(D.isScene !== !0 && (D = Pt), Ne.resetTextureUnits())
      let oe = D.fog,
        pe =
          V.isMeshStandardMaterial || V.isMeshLambertMaterial || V.isMeshPhongMaterial
            ? D.environment
            : null,
        he =
          I === null
            ? C.outputColorSpace
            : I.isXRRenderTarget === !0
              ? I.texture.colorSpace
              : He.workingColorSpace,
        _e =
          V.isMeshStandardMaterial ||
          (V.isMeshLambertMaterial && !V.envMap) ||
          (V.isMeshPhongMaterial && !V.envMap),
        we = ot.get(V.envMap || pe, _e),
        ke = V.vertexColors === !0 && !!q.attributes.color && q.attributes.color.itemSize === 4,
        je = !!q.attributes.tangent && (!!V.normalMap || V.anisotropy > 0),
        Se = !!q.morphAttributes.position,
        Ke = !!q.morphAttributes.normal,
        xt = !!q.morphAttributes.color,
        $e = wi
      V.toneMapped && (I === null || I.isXRRenderTarget === !0) && ($e = C.toneMapping)
      let Qe = q.morphAttributes.position || q.morphAttributes.normal || q.morphAttributes.color,
        ht = Qe !== void 0 ? Qe.length : 0,
        ye = Me.get(V),
        kt = T.state.lights
      if (et === !0 && (Ot === !0 || S !== k)) {
        let tt = S === k && V.id === J
        U.setState(V, S, tt)
      }
      let hr = !1,
        ur = !1
      V.version === ye.__version
        ? (ye.needsLights && ye.lightsStateVersion !== kt.state.version) ||
          (G.isBatchedMesh && ye.batching === !1) ||
          (!G.isBatchedMesh && ye.batching === !0) ||
          (G.isBatchedMesh && ye.batchingColor === !0 && G._colorsTexture === null) ||
          (G.isBatchedMesh && ye.batchingColor === !1 && G._colorsTexture !== null) ||
          (G.isInstancedMesh && ye.instancing === !1) ||
          (!G.isInstancedMesh && ye.instancing === !0) ||
          (G.isSkinnedMesh && ye.skinning === !1) ||
          (!G.isSkinnedMesh && ye.skinning === !0) ||
          (G.isInstancedMesh && ye.instancingColor === !0 && G.instanceColor === null) ||
          (G.isInstancedMesh && ye.instancingColor === !1 && G.instanceColor !== null) ||
          (G.isInstancedMesh && ye.instancingMorph === !0 && G.morphTexture === null) ||
          (G.isInstancedMesh && ye.instancingMorph === !1 && G.morphTexture !== null) ||
          ye.envMap !== we ||
          (V.fog === !0 && ye.fog !== oe) ||
          (ye.numClippingPlanes !== void 0 &&
            (ye.numClippingPlanes !== U.numPlanes || ye.numIntersection !== U.numIntersection)) ||
          ye.vertexAlphas !== ke ||
          ye.vertexTangents !== je ||
          ye.morphTargets !== Se ||
          ye.morphNormals !== Ke ||
          ye.morphColors !== xt ||
          ye.morphTargetsCount !== ht ||
          ye.numLightProbeGrids !== eh(T.state.lightProbeGridArray)
          ? (hr = !0)
          : (ye.outputColorSpace !== he || ye.toneMapping !== $e) && (ur = !0)
        : ((hr = !0), (ye.__version = V.version))
      let Ft = ye.currentProgram
      ;(hr === !0 || ur === !0) &&
        ((Ft = ur === !0 ? T0(V, D, G, he, $e) : ya(V, D, G)),
        L && V.isNodeMaterial && L.onUpdateProgram(V, Ft, ye))
      let bn = !1,
        er = !1,
        dr = !1,
        qe = Ft.getUniforms(),
        Lt = ye.uniforms
      if (
        (ue.useProgram(Ft.program) && ((bn = !0), (er = !0), (dr = !0)),
        V.id !== J && ((J = V.id), (er = !0)),
        bn || k !== S)
      ) {
        ;(ue.buffers.depth.getReversed() &&
          S.reversedDepth !== !0 &&
          ((S._reversedDepth = !0), S.updateProjectionMatrix()),
          qe.setValue(O, "projectionMatrix", S.projectionMatrix),
          qe.setValue(O, "viewMatrix", S.matrixWorldInverse))
        let tt = qe.map.cameraPosition
        ;(tt !== void 0 && tt.setValue(O, rt.setFromMatrixPosition(S.matrixWorld)),
          ct.logarithmicDepthBuffer &&
            qe.setValue(O, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)),
          (V.isMeshPhongMaterial ||
            V.isMeshToonMaterial ||
            V.isMeshLambertMaterial ||
            V.isMeshBasicMaterial ||
            V.isMeshStandardMaterial ||
            V.isShaderMaterial) &&
            qe.setValue(O, "isOrthographic", S.isOrthographicCamera === !0),
          k !== S && ((k = S), (er = !0), (dr = !0)))
      }
      if (
        (ye.needsLights &&
          (kt.state.sunShadowMap.length > 0 &&
            qe.setValue(O, "sunShadowMap", kt.state.sunShadowMap, Ne),
          kt.state.directionalShadowMap.length > 0 &&
            qe.setValue(O, "directionalShadowMap", kt.state.directionalShadowMap, Ne),
          kt.state.spotShadowMap.length > 0 &&
            qe.setValue(O, "spotShadowMap", kt.state.spotShadowMap, Ne),
          kt.state.pointShadowMap.length > 0 &&
            qe.setValue(O, "pointShadowMap", kt.state.pointShadowMap, Ne)),
        G.isSkinnedMesh)
      ) {
        ;(qe.setOptional(O, G, "bindMatrix"), qe.setOptional(O, G, "bindMatrixInverse"))
        let tt = G.skeleton
        tt &&
          (tt.boneTexture === null && tt.computeBoneTexture(),
          qe.setValue(O, "boneTexture", tt.boneTexture, Ne))
      }
      G.isBatchedMesh &&
        (qe.setOptional(O, G, "batchingTexture"),
        qe.setValue(O, "batchingTexture", G._matricesTexture, Ne),
        qe.setOptional(O, G, "batchingIdTexture"),
        qe.setValue(O, "batchingIdTexture", G._indirectTexture, Ne),
        qe.setOptional(O, G, "batchingColorTexture"),
        G._colorsTexture !== null && qe.setValue(O, "batchingColorTexture", G._colorsTexture, Ne))
      let ci = q.morphAttributes
      if (
        ((ci.position !== void 0 || ci.normal !== void 0 || ci.color !== void 0) &&
          N.update(G, q, Ft),
        (er || ye.receiveShadow !== G.receiveShadow) &&
          ((ye.receiveShadow = G.receiveShadow), qe.setValue(O, "receiveShadow", G.receiveShadow)),
        (V.isMeshStandardMaterial || V.isMeshLambertMaterial || V.isMeshPhongMaterial) &&
          V.envMap === null &&
          D.environment !== null &&
          (Lt.envMapIntensity.value = D.environmentIntensity),
        Lt.dfgLUT !== void 0 && (Lt.dfgLUT.value = wv()),
        er)
      ) {
        if (
          (qe.setValue(O, "toneMappingExposure", C.toneMappingExposure),
          ye.needsLights && A0(Lt, dr),
          oe && V.fog === !0 && K.refreshFogUniforms(Lt, oe),
          K.refreshMaterialUniforms(Lt, V, Ee, be, T.state.transmissionRenderTarget[S.id]),
          ye.needsLights && ye.numLightProbeGrids > 0)
        ) {
          let tt = b,
            Gt = 0
          for (let Bi of T.state.lightProbeGridArray)
            Bi.texture !== null &&
              ((tt.textures[Gt] = Bi.texture),
              (tt.min[Gt] = Bi.boundingBox.min),
              (tt.max[Gt] = Bi.boundingBox.max),
              (tt.resolution[Gt] = Bi.resolution),
              Gt++)
          for (let Bi in tt) tt[Bi].length = Gt
          ;((Lt.probesSH.value = tt.textures),
            (Lt.probesMin.value = tt.min),
            (Lt.probesMax.value = tt.max),
            (Lt.probesResolution.value = tt.resolution))
        }
        dn.upload(O, th(ye), Lt, Ne)
      }
      if (
        (V.isShaderMaterial &&
          V.uniformsNeedUpdate === !0 &&
          (dn.upload(O, th(ye), Lt, Ne), (V.uniformsNeedUpdate = !1)),
        V.isSpriteMaterial && qe.setValue(O, "center", G.center),
        qe.setValue(O, "modelViewMatrix", G.modelViewMatrix),
        qe.setValue(O, "normalMatrix", G.normalMatrix),
        qe.setValue(O, "modelMatrix", G.matrixWorld),
        V.uniformsGroups !== void 0)
      ) {
        let tt = V.uniformsGroups
        for (let Gt = 0, Bi = tt.length; Gt < Bi; Gt++) {
          let ah = tt[Gt]
          ;(ce.update(ah, Ft), ce.bind(ah, Ft))
        }
      }
      return Ft
    }
    function A0(S, D) {
      ;((S.ambientLightColor.needsUpdate = D),
        (S.lightProbe.needsUpdate = D),
        (S.sunLights.needsUpdate = D),
        (S.sunLightShadows.needsUpdate = D),
        (S.directionalLights.needsUpdate = D),
        (S.directionalLightShadows.needsUpdate = D),
        (S.pointLights.needsUpdate = D),
        (S.pointLightShadows.needsUpdate = D),
        (S.spotLights.needsUpdate = D),
        (S.spotLightShadows.needsUpdate = D),
        (S.rectAreaLights.needsUpdate = D),
        (S.hemisphereLights.needsUpdate = D))
    }
    function R0(S) {
      return (
        S.isMeshLambertMaterial ||
        S.isMeshToonMaterial ||
        S.isMeshPhongMaterial ||
        S.isMeshStandardMaterial ||
        S.isShadowMaterial ||
        (S.isShaderMaterial && S.lights === !0)
      )
    }
    ;((this.getActiveCubeFace = function () {
      return R
    }),
      (this.getActiveMipmapLevel = function () {
        return W
      }),
      (this.getRenderTarget = function () {
        return I
      }),
      (this.setRenderTargetTextures = function (S, D, q) {
        let V = Me.get(S)
        ;((V.__autoAllocateDepthBuffer = S.resolveDepthBuffer === !1),
          V.__autoAllocateDepthBuffer === !1 && (V.__useRenderToTexture = !1),
          (Me.get(S.texture).__webglTexture = D),
          (Me.get(S.depthTexture).__webglTexture = V.__autoAllocateDepthBuffer ? void 0 : q),
          (V.__hasExternalTextures = !0))
      }),
      (this.setRenderTargetFramebuffer = function (S, D) {
        let q = Me.get(S)
        ;((q.__webglFramebuffer = D), (q.__useDefaultFramebuffer = D === void 0))
      }),
      (this.setRenderTarget = function (S, D = 0, q = 0) {
        ;((I = S), (R = D), (W = q))
        let V = null,
          G = !1,
          oe = !1
        if (S) {
          let pe = Me.get(S)
          if (pe.__useDefaultFramebuffer !== void 0) {
            ;(ue.bindFramebuffer(O.FRAMEBUFFER, pe.__webglFramebuffer),
              X.copy(S.viewport),
              $.copy(S.scissor),
              (ve = S.scissorTest),
              ue.viewport(X),
              ue.scissor($),
              ue.setScissorTest(ve),
              (J = -1))
            return
          } else if (pe.__webglFramebuffer === void 0) Ne.setupRenderTarget(S)
          else if (pe.__hasExternalTextures)
            Ne.rebindTextures(
              S,
              Me.get(S.texture).__webglTexture,
              Me.get(S.depthTexture).__webglTexture,
            )
          else if (S.depthBuffer) {
            let we = S.depthTexture
            if (pe.__boundDepthTexture !== we) {
              if (
                we !== null &&
                Me.has(we) &&
                (S.width !== we.image.width || S.height !== we.image.height)
              )
                throw new Error(
                  "THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.",
                )
              Ne.setupDepthRenderbuffer(S)
            }
          }
          let he = S.texture
          ;(he.isData3DTexture || he.isDataArrayTexture || he.isCompressedArrayTexture) && (oe = !0)
          let _e = Me.get(S).__webglFramebuffer
          ;(S.isWebGLCubeRenderTarget
            ? (Array.isArray(_e[D]) ? (V = _e[D][q]) : (V = _e[D]), (G = !0))
            : S.samples > 0 && Ne.useMultisampledRTT(S) === !1
              ? (V = Me.get(S).__webglMultisampledFramebuffer)
              : Array.isArray(_e)
                ? (V = _e[q])
                : (V = _e),
            X.copy(S.viewport),
            $.copy(S.scissor),
            (ve = S.scissorTest))
        } else
          (X.copy(Ge).multiplyScalar(Ee).floor(), $.copy(Re).multiplyScalar(Ee).floor(), (ve = gt))
        if (
          (q !== 0 && (V = z),
          ue.bindFramebuffer(O.FRAMEBUFFER, V) && ue.drawBuffers(S, V),
          ue.viewport(X),
          ue.scissor($),
          ue.setScissorTest(ve),
          G)
        ) {
          let pe = Me.get(S.texture)
          O.framebufferTexture2D(
            O.FRAMEBUFFER,
            O.COLOR_ATTACHMENT0,
            O.TEXTURE_CUBE_MAP_POSITIVE_X + D,
            pe.__webglTexture,
            q,
          )
        } else if (oe) {
          let pe = D
          for (let he = 0; he < S.textures.length; he++) {
            let _e = Me.get(S.textures[he])
            O.framebufferTextureLayer(
              O.FRAMEBUFFER,
              O.COLOR_ATTACHMENT0 + he,
              _e.__webglTexture,
              q,
              pe,
            )
          }
        } else if (S !== null && q !== 0) {
          let pe = Me.get(S.texture)
          O.framebufferTexture2D(
            O.FRAMEBUFFER,
            O.COLOR_ATTACHMENT0,
            O.TEXTURE_2D,
            pe.__webglTexture,
            q,
          )
        }
        J = -1
      }))
    function rh(S) {
      let D = Me.get(S)
      return (
        (D.__readFormat !== S.format || D.__readType !== S.type) &&
          ((D.__readFormat = S.format),
          (D.__readType = S.type),
          (D.__formatReadable = ct.textureFormatReadable(S.format)),
          (D.__typeReadable = ct.textureTypeReadable(S.type))),
        D
      )
    }
    ;((this.readRenderTargetPixels = function (S, D, q, V, G, oe, pe, he = 0) {
      if (!(S && S.isWebGLRenderTarget)) {
        Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.")
        return
      }
      let _e = Me.get(S).__webglFramebuffer
      if (
        (S.isWebGLCubeRenderTarget &&
          pe !== void 0 &&
          ((_e = _e[pe]), Array.isArray(_e) && (_e = _e[0])),
        _e)
      ) {
        ue.bindFramebuffer(O.FRAMEBUFFER, _e)
        try {
          let we = S.textures[he],
            ke = we.format,
            je = we.type
          S.textures.length > 1 && O.readBuffer(O.COLOR_ATTACHMENT0 + he)
          let Se = rh(we)
          if (Se.__formatReadable === !1) {
            Le(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
            )
            return
          }
          if (Se.__typeReadable === !1) {
            Le(
              "WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
            )
            return
          }
          D >= 0 &&
            D <= S.width - V &&
            q >= 0 &&
            q <= S.height - G &&
            O.readPixels(D, q, V, G, ae.convert(ke), ae.convert(je), oe)
        } finally {
          let we = I !== null ? Me.get(I).__webglFramebuffer : null
          ue.bindFramebuffer(O.FRAMEBUFFER, we)
        }
      }
    }),
      (this.readRenderTargetPixelsAsync = async function (S, D, q, V, G, oe, pe, he = 0) {
        if (!(S && S.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          )
        let _e = Me.get(S).__webglFramebuffer
        if (
          (S.isWebGLCubeRenderTarget &&
            pe !== void 0 &&
            ((_e = _e[pe]), Array.isArray(_e) && (_e = _e[0])),
          _e)
        )
          if (D >= 0 && D <= S.width - V && q >= 0 && q <= S.height - G) {
            ue.bindFramebuffer(O.FRAMEBUFFER, _e)
            let we = S.textures[he],
              ke = we.format,
              je = we.type
            S.textures.length > 1 && O.readBuffer(O.COLOR_ATTACHMENT0 + he)
            let Se = rh(we)
            if (Se.__formatReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              )
            if (Se.__typeReadable === !1)
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              )
            let Ke = O.createBuffer()
            ;(O.bindBuffer(O.PIXEL_PACK_BUFFER, Ke),
              O.bufferData(O.PIXEL_PACK_BUFFER, oe.byteLength, O.STREAM_READ),
              O.readPixels(D, q, V, G, ae.convert(ke), ae.convert(je), 0),
              O.bindBuffer(O.PIXEL_PACK_BUFFER, null))
            let xt = I !== null ? Me.get(I).__webglFramebuffer : null
            ue.bindFramebuffer(O.FRAMEBUFFER, xt)
            let $e = O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE, 0)
            return (
              O.flush(),
              await Jh(O, $e, 4),
              O.bindBuffer(O.PIXEL_PACK_BUFFER, Ke),
              O.getBufferSubData(O.PIXEL_PACK_BUFFER, 0, oe),
              O.bindBuffer(O.PIXEL_PACK_BUFFER, null),
              O.deleteBuffer(Ke),
              O.deleteSync($e),
              oe
            )
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            )
      }),
      (this.copyFramebufferToTexture = function (S, D = null, q = 0) {
        let V = Math.pow(2, -q),
          G = Math.floor(S.image.width * V),
          oe = Math.floor(S.image.height * V),
          pe = D !== null ? D.x : 0,
          he = D !== null ? D.y : 0
        ;(Ne.setTexture2D(S, 0),
          O.copyTexSubImage2D(O.TEXTURE_2D, q, 0, 0, pe, he, G, oe),
          ue.unbindTexture())
      }),
      (this.copyTextureToTexture = function (S, D, q = null, V = null, G = 0, oe = 0) {
        let pe,
          he,
          _e,
          we,
          ke,
          je,
          Se,
          Ke,
          xt,
          $e = S.isCompressedTexture ? S.mipmaps[oe] : S.image
        if (q !== null)
          ((pe = q.max.x - q.min.x),
            (he = q.max.y - q.min.y),
            (_e = q.isBox3 ? q.max.z - q.min.z : 1),
            (we = q.min.x),
            (ke = q.min.y),
            (je = q.isBox3 ? q.min.z : 0))
        else {
          let qe = Math.pow(2, -G)
          ;((pe = Math.floor($e.width * qe)),
            (he = Math.floor($e.height * qe)),
            S.isDataArrayTexture
              ? (_e = $e.depth)
              : S.isData3DTexture
                ? (_e = Math.floor($e.depth * qe))
                : (_e = 1),
            (we = 0),
            (ke = 0),
            (je = 0))
        }
        V !== null ? ((Se = V.x), (Ke = V.y), (xt = V.z)) : ((Se = 0), (Ke = 0), (xt = 0))
        let Qe = ae.convert(D.format),
          ht = ae.convert(D.type),
          ye
        ;(D.isData3DTexture
          ? (Ne.setTexture3D(D, 0), (ye = O.TEXTURE_3D))
          : D.isDataArrayTexture || D.isCompressedArrayTexture
            ? (Ne.setTexture2DArray(D, 0), (ye = O.TEXTURE_2D_ARRAY))
            : (Ne.setTexture2D(D, 0), (ye = O.TEXTURE_2D)),
          ue.activeTexture(O.TEXTURE0),
          ue.pixelStorei(O.UNPACK_FLIP_Y_WEBGL, D.flipY),
          ue.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL, D.premultiplyAlpha),
          ue.pixelStorei(O.UNPACK_ALIGNMENT, D.unpackAlignment))
        let kt = ue.getParameter(O.UNPACK_ROW_LENGTH),
          hr = ue.getParameter(O.UNPACK_IMAGE_HEIGHT),
          ur = ue.getParameter(O.UNPACK_SKIP_PIXELS),
          Ft = ue.getParameter(O.UNPACK_SKIP_ROWS),
          bn = ue.getParameter(O.UNPACK_SKIP_IMAGES)
        ;(ue.pixelStorei(O.UNPACK_ROW_LENGTH, $e.width),
          ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT, $e.height),
          ue.pixelStorei(O.UNPACK_SKIP_PIXELS, we),
          ue.pixelStorei(O.UNPACK_SKIP_ROWS, ke),
          ue.pixelStorei(O.UNPACK_SKIP_IMAGES, je))
        let er = S.isDataArrayTexture || S.isData3DTexture,
          dr = D.isDataArrayTexture || D.isData3DTexture
        if (S.isDepthTexture) {
          let qe = Me.get(S),
            Lt = Me.get(D),
            ci = Me.get(qe.__renderTarget),
            tt = Me.get(Lt.__renderTarget)
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, ci.__webglFramebuffer),
            ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, tt.__webglFramebuffer))
          for (let Gt = 0; Gt < _e; Gt++)
            (er &&
              (O.framebufferTextureLayer(
                O.READ_FRAMEBUFFER,
                O.COLOR_ATTACHMENT0,
                Me.get(S).__webglTexture,
                G,
                je + Gt,
              ),
              O.framebufferTextureLayer(
                O.DRAW_FRAMEBUFFER,
                O.COLOR_ATTACHMENT0,
                Me.get(D).__webglTexture,
                oe,
                xt + Gt,
              )),
              O.blitFramebuffer(
                we,
                ke,
                we + pe,
                ke + he,
                Se,
                Ke,
                Se + pe,
                Ke + he,
                O.DEPTH_BUFFER_BIT,
                O.NEAREST,
              ))
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, null),
            ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, null))
        } else if (G !== 0 || S.isRenderTargetTexture || Me.has(S)) {
          let qe = Me.get(S),
            Lt = Me.get(D)
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, j), ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, P))
          for (let ci = 0; ci < _e; ci++)
            (er
              ? O.framebufferTextureLayer(
                  O.READ_FRAMEBUFFER,
                  O.COLOR_ATTACHMENT0,
                  qe.__webglTexture,
                  G,
                  je + ci,
                )
              : O.framebufferTexture2D(
                  O.READ_FRAMEBUFFER,
                  O.COLOR_ATTACHMENT0,
                  O.TEXTURE_2D,
                  qe.__webglTexture,
                  G,
                ),
              dr
                ? O.framebufferTextureLayer(
                    O.DRAW_FRAMEBUFFER,
                    O.COLOR_ATTACHMENT0,
                    Lt.__webglTexture,
                    oe,
                    xt + ci,
                  )
                : O.framebufferTexture2D(
                    O.DRAW_FRAMEBUFFER,
                    O.COLOR_ATTACHMENT0,
                    O.TEXTURE_2D,
                    Lt.__webglTexture,
                    oe,
                  ),
              G !== 0
                ? O.blitFramebuffer(
                    we,
                    ke,
                    we + pe,
                    ke + he,
                    Se,
                    Ke,
                    Se + pe,
                    Ke + he,
                    O.COLOR_BUFFER_BIT,
                    O.NEAREST,
                  )
                : dr
                  ? O.copyTexSubImage3D(ye, oe, Se, Ke, xt + ci, we, ke, pe, he)
                  : O.copyTexSubImage2D(ye, oe, Se, Ke, we, ke, pe, he))
          ;(ue.bindFramebuffer(O.READ_FRAMEBUFFER, null),
            ue.bindFramebuffer(O.DRAW_FRAMEBUFFER, null))
        } else
          dr
            ? S.isDataTexture || S.isData3DTexture
              ? O.texSubImage3D(ye, oe, Se, Ke, xt, pe, he, _e, Qe, ht, $e.data)
              : D.isCompressedArrayTexture
                ? O.compressedTexSubImage3D(ye, oe, Se, Ke, xt, pe, he, _e, Qe, $e.data)
                : O.texSubImage3D(ye, oe, Se, Ke, xt, pe, he, _e, Qe, ht, $e)
            : S.isDataTexture
              ? O.texSubImage2D(O.TEXTURE_2D, oe, Se, Ke, pe, he, Qe, ht, $e.data)
              : S.isCompressedTexture
                ? O.compressedTexSubImage2D(
                    O.TEXTURE_2D,
                    oe,
                    Se,
                    Ke,
                    $e.width,
                    $e.height,
                    Qe,
                    $e.data,
                  )
                : O.texSubImage2D(O.TEXTURE_2D, oe, Se, Ke, pe, he, Qe, ht, $e)
        ;(ue.pixelStorei(O.UNPACK_ROW_LENGTH, kt),
          ue.pixelStorei(O.UNPACK_IMAGE_HEIGHT, hr),
          ue.pixelStorei(O.UNPACK_SKIP_PIXELS, ur),
          ue.pixelStorei(O.UNPACK_SKIP_ROWS, Ft),
          ue.pixelStorei(O.UNPACK_SKIP_IMAGES, bn),
          oe === 0 &&
            D.generateMipmaps === !0 &&
            D.mipmapsAutoUpdate === !0 &&
            O.generateMipmap(ye),
          ue.unbindTexture())
      }),
      (this.initRenderTarget = function (S) {
        Me.get(S).__webglFramebuffer === void 0 && Ne.setupRenderTarget(S)
      }),
      (this.initTexture = function (S) {
        ;(S.isCubeTexture
          ? Ne.setTextureCube(S, 0)
          : S.isData3DTexture
            ? Ne.setTexture3D(S, 0)
            : S.isDataArrayTexture || S.isCompressedArrayTexture
              ? Ne.setTexture2DArray(S, 0)
              : Ne.setTexture2D(S, 0),
          ue.unbindTexture())
      }),
      (this.resetState = function () {
        ;((R = 0), (W = 0), (I = null), ue.reset(), de.reset())
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })))
  }
  get coordinateSystem() {
    return ti
  }
  get outputColorSpace() {
    return this._outputColorSpace
  }
  set outputColorSpace(e) {
    this._outputColorSpace = e
    let t = this.getContext()
    ;((t.drawingBufferColorSpace = He._getDrawingBufferColorSpace(e)),
      (t.unpackColorSpace = He._getUnpackColorSpace()))
  }
}
