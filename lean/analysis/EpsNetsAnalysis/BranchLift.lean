/-
  Branch construction of note 104. A finite configuration with
  distinguished lower facets at height x² can be moved into R³
  with all those facets realized by strictly empty circumspheres.
-/
module
public import EpsNetsAnalysis.EmptyTetrahedra

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

structure Site where
  x : ℝ
  y : ℝ
  z : ℝ

abbrev Vec := Fin 4 → ℝ
abbrev Mat := Matrix (Fin 4) (Fin 4) ℝ
abbrev Quad (ι : Type) := Fin 4 → ι
abbrev Pt := EmptyTetrahedra.Pt

def row (p : Site) : Vec := ![1,p.x,p.y,p.z]
def ev (c : Vec) (p : Site) := c 0 + p.x*c 1 + p.y*c 2 + p.z*c 3
def gap (c : Vec) (p : Site) := p.x^2 - ev c p
def par (t : ℝ) : Vec := ![0,0,t,-t^2]
def Below (t : ℝ) (c : Vec) : Prop := 2*t*c 2 + c 3 < t^2
def Safe (T : Finset ℝ) (c : Vec) : Prop := ∀ t ∈ T, Below t c

variable {ι : Type}

def Regular (P : ι → Site) (q : Quad ι) : Prop :=
  ∀ c : Vec, (∀ j, ev c (P (q j)) = 0) → c = 0

def Boundary (P : ι → Site) (q : Quad ι) (c : Vec) : Prop :=
  (∀ j, gap c (P (q j)) = 0) ∧ ∀ i, i ∉ Set.range q → 0 < gap c (P i)

def Facet (P : ι → Site) (T : Finset ℝ) (q : Quad ι) : Prop :=
  Regular P q ∧ ∃ c, Safe T c ∧ Boundary P q c

def Edge (P : ι → Site) (a b : ι) (t : ℝ) : Prop :=
  (P a).x ≠ (P b).x ∧ ∃ c : Vec, c 2 = t ∧ c 3 = -t^2 ∧
    gap c (P a) = 0 ∧ gap c (P b) = 0 ∧
    ∀ i, i ≠ a → i ≠ b → 0 < gap c (P i)

lemma row_ev (p : Site) (c : Vec) : row p ⬝ᵥ c = ev c p := by
  simp [row,ev,dotProduct,Fin.sum_univ_four]

lemma par_safe {T : Finset ℝ} {t : ℝ} (ht : t ∉ T) : Safe T (par t) := by
  intro u hu
  have h : u ≠ t := by rintro rfl; contradiction
  simp [Below,par]
  nlinarith [sq_pos_of_ne_zero (sub_ne_zero.mpr h)]

def sol (M : Mat) (v : Vec) := M⁻¹ *ᵥ v

lemma sol_ok {M : Mat} (hd : M.det ≠ 0) (v : Vec) : M *ᵥ sol M v = v := by
  rw [sol, Matrix.mulVec_mulVec, Matrix.mul_nonsing_inv _ (isUnit_iff_ne_zero.mpr hd),
      Matrix.one_mulVec]

lemma det_iff (M : Mat) : M.det ≠ 0 ↔ ∀ c : Vec, M *ᵥ c = 0 → c = 0 := by
  rw [← isUnit_iff_ne_zero, ← Matrix.isUnit_iff_isUnit_det,
    ← Matrix.mulVec_injective_iff_isUnit]
  constructor
  · exact fun h c hc => h (hc.trans (Matrix.mulVec_zero _).symm)
  · intro h v w hvw
    exact sub_eq_zero.mp (h _ (by rw [Matrix.mulVec_sub,hvw,sub_self]))

lemma sol_unique {M : Mat} (hd : M.det ≠ 0) {c v : Vec} (hc : M *ᵥ c = v) :
    sol M v = c := by
  apply sub_eq_zero.mp
  exact (det_iff M).mp hd _ (by rw [Matrix.mulVec_sub, hc, sol_ok hd, sub_self])

lemma sol_cont {M : ℝ → Mat} {v : ℝ → Vec} (hm : Continuous M) (hv : Continuous v)
    (hd : (M 0).det ≠ 0) : ContinuousAt (fun h => sol (M h) (v h)) 0 := by
  have inv : ContinuousAt Ring.inverse (M 0).det := by
    rw [show (Ring.inverse : ℝ → ℝ) = Inv.inv from funext Ring.inverse_eq_inv]
    exact continuousAt_inv₀ hd
  have hc := (continuousAt_matrix_inv _ inv).comp hm.continuousAt (x := 0)
  have hp : Continuous (fun p : Mat × Vec => p.1 *ᵥ p.2) :=
    continuous_fst.matrix_mulVec continuous_snd
  exact hp.continuousAt.comp (hc.prodMk_nhds hv.continuousAt)

lemma safe_near {T : Finset ℝ} {c : ℝ → Vec} (h : Safe T (c 0))
    (hc : ContinuousAt c 0) : ∀ᶠ u in 𝓝 0, Safe T (c u) := by
  refine (eventually_all_finset T).mpr fun t ht => ?_
  have he (j : Fin 4) : ContinuousAt (fun h => c h j) 0 := (continuous_apply j).continuousAt.comp hc
  exact ((continuousAt_const.mul (he 2)).add (he 3)).eventually_lt
    continuousAt_const (h t ht)

lemma ev_cont {c : ℝ → Vec} (hc : ContinuousAt c 0) (p : Site) :
    ContinuousAt (fun h => ev (c h) p) 0 := by
  have he (j : Fin 4) : ContinuousAt (fun h => c h j) 0 :=
    (continuous_apply j).continuousAt.comp hc
  unfold ev
  exact (((he 0).add (continuousAt_const.mul (he 1))).add
    (continuousAt_const.mul (he 2))).add (continuousAt_const.mul (he 3))

/-- An endpoint determinant avoids choosing a slope through a moving pair. -/
def side (p q r : Site) (c : Vec) : ℝ :=
  (q.x-p.x) * ((q.x-p.x)*(gap c r-gap c p) - (r.x-p.x)*(gap c q-gap c p))

lemma side_eq (p q r : Site) {c v : Vec} (h₂ : c 2 = v 2) (h₃ : c 3 = v 3) :
    side p q r c = side p q r v := by
  unfold side gap ev
  rw [h₂,h₃]
  ring

lemma side_pos {p q r : Site} {c : Vec} (hne : p.x ≠ q.x)
    (ha : gap c p = 0) (hb : gap c q = 0) (hr : 0 < gap c r) :
    0 < side p q r c := by
  have hx := sq_pos_of_ne_zero (sub_ne_zero.mpr (Ne.symm hne))
  have eq : side p q r c = (q.x-p.x)^2 * gap c r := by
    rw [side, ha, hb]; ring
  rw [eq]
  exact mul_pos hx hr

lemma edge_side {P : ι → Site} {a b i : ι} {t : ℝ}
    (he : Edge P a b t) (ha : i ≠ a) (hb : i ≠ b) :
    0 < side (P a) (P b) (P i) (par t) := by
  obtain ⟨hn,c,h₂,h₃,h₀,h₁,hs⟩ := he
  rw [← side_eq _ _ _ (c := c) (v := par t) (by simpa [par] using h₂) (by simpa [par] using h₃)]
  exact side_pos hn h₀ h₁ (hs i ha hb)

lemma side_cont {c : ℝ → Vec} (hc : ContinuousAt c 0) (p q r : Site) :
    ContinuousAt (fun h => side p q r (c h)) 0 := by
  have hg (s : Site) : ContinuousAt (fun h => gap (c h) s) 0 :=
    continuousAt_const.sub (ev_cont hc s)
  exact continuousAt_const.mul ((continuousAt_const.mul ((hg r).sub (hg p))).sub
    (continuousAt_const.mul ((hg q).sub (hg p))))

def through (p q : Site) (t : ℝ) : Vec :=
  let r := (gap (par t) q - gap (par t) p) / (q.x - p.x)
  ![gap (par t) p - p.x*r, r, t, -t^2]

lemma edge_of_side {P : ι → Site} {a b : ι} {t : ℝ}
    (hne : (P a).x ≠ (P b).x)
    (hs : ∀ i, i ≠ a → i ≠ b → 0 < side (P a) (P b) (P i) (par t)) :
    Edge P a b t := by
  have h (r : Site) :
      ((P b).x-(P a).x)^2 * gap (through (P a) (P b) t) r =
        side (P a) (P b) r (par t) := by
    have hx := sub_ne_zero.mpr (Ne.symm hne)
    simp [side,through,gap,ev,par]
    field_simp
    ring
  have hx := (sq_pos_of_ne_zero (sub_ne_zero.mpr (Ne.symm hne))).ne'
  refine ⟨hne,through (P a) (P b) t,rfl,rfl,?_,?_,?_⟩
  · exact (mul_eq_zero.mp ((h _).trans (by simp [side]))).resolve_left hx
  · exact (mul_eq_zero.mp ((h _).trans (by simp [side]))).resolve_left hx
  · intro i ha hb
    exact pos_of_mul_pos_right (by rw [h]; exact hs i ha hb) (le_of_lt
      (sq_pos_of_ne_zero (sub_ne_zero.mpr (Ne.symm hne))))


open EmptyTetrahedra (Independent power)

def Delaunay (P : ι → Pt) (q : Quad ι) : Prop :=
  Independent (P ∘ q) ∧
   ∃ B : ContinuousBall3 ℝ, (∀ j, power B (P (q j)) = 0) ∧
                           ∀ i, i ∉ Set.range q → 0 < power B (P i)

def placed (r : ℝ) (p : Site) : Pt := (p.x,r*p.y,r*p.z)
def ht (r : ℝ) (p : Site) := p.x^2 + (r*p.y)^2 + (r*p.z)^2

lemma reg_independent {P : ι → Site} {q : Quad ι} (hr : Regular P q)
    {r : ℝ} (hp : 0 < r) : Independent (placed r ∘ P ∘ q) := by
  intro a b c d h
  have hg := hr ![a,b,r*c,r*d] (by
    intro j
    simpa [ev,placed,mul_assoc,mul_left_comm,mul_comm] using h j)
  exact ⟨congrFun hg 0,congrFun hg 1,
    (mul_eq_zero.mp (show r*c = 0 from congrFun hg 2)).resolve_left hp.ne',
    (mul_eq_zero.mp (show r*d = 0 from congrFun hg 3)).resolve_left hp.ne'⟩

lemma empty_of_form {P : ι → Site} {q : Quad ι} {c : Vec} {r : ℝ}
    (hp : 0 < r) (hr : Regular P q)
    (he : ∀ j, ht r (P (q j)) = ev c (P (q j)))
    (hs : ∀ i, i ∉ Set.range q → ev c (P i) < ht r (P i)) :
    Delaunay (placed r ∘ P) q := by
  let x := c 1 / 2
  let y := c 2 / (2*r)
  let z := c 3 / (2*r)
  let d := x^2+y^2+z^2+c 0
  have form (p : Site) :
      (p.x-x)^2+(r*p.y-y)^2+(r*p.z-z)^2-d = ht r p-ev c p := by
    unfold d x y z ht ev
    field_simp
    ring
  have hd : 0 < d := by
    by_contra! h
    have hx (j : Fin 4) : (P (q j)).x = x := by
      have hn := form (P (q j))
      rw [he j,sub_self] at hn
      apply sub_eq_zero.mp
      apply sq_eq_zero_iff.mp
      nlinarith [sq_nonneg (r*(P (q j)).y-y),sq_nonneg (r*(P (q j)).z-z)]
    have hf := hr ![-x,1,0,0] (by intro j; simp [ev,hx])
    exact one_ne_zero (show (1 : ℝ) = 0 from congrFun hf 1)
  let B : ContinuousBall3 ℝ := ⟨x,y,z,d,hd⟩
  have hh (i : ι) : power B ((placed r ∘ P) i) = ht r (P i)-ev c (P i) :=
    form (P i)
  exact ⟨reg_independent hr hp,B,
    fun j => (hh (q j)).trans (sub_eq_zero.mpr (he j)),
    fun i hi => (hh i).symm ▸ sub_pos.mpr (hs i hi)⟩

variable [Fintype ι]

lemma all_near (p : ℝ → ι → Prop) {l : Filter ℝ} :
    (∀ᶠ r in l, ∀ i, p r i) ↔ ∀ i, ∀ᶠ r in l, p r i := by
  simp

lemma facet_near {P : ι → Site} {T : Finset ℝ} {q : Quad ι} (hq : Facet P T q) :
    ∀ᶠ r in 𝓝[>] (0 : ℝ), Delaunay (placed r ∘ P) q := by
  let M : Mat := Matrix.of fun i => row (P (q i))
  let v : ℝ → Vec := fun r i => ht r (P (q i))
  have me (c : Vec) (j : Fin 4) : (M *ᵥ c) j = ev c (P (q j)) :=
    row_ev _ _
  have hd : M.det ≠ 0 := by
    rw [det_iff]
    intro c hc
    apply hq.1
    intro j
    rw [← me,hc]; rfl
  have hv : Continuous v := by
    apply continuous_pi
    intro i
    simp [v,ht]
    fun_prop
  have hm := sol_cont (M := fun _ => M) continuous_const hv hd
  obtain ⟨c,_,hc,ho⟩ := hq.2
  have hz : sol M (v 0) = c := by
    apply sol_unique hd
    funext j
    rw [me]
    simpa [v,ht] using (sub_eq_zero.mp (hc j)).symm
  have hs : ∀ᶠ r in 𝓝 (0 : ℝ), ∀ i, i ∉ Set.range q →
      ev (sol M (v r)) (P i) < ht r (P i) := by
    apply (all_near _).mpr
    intro i
    by_cases hi : i ∈ Set.range q
    · exact Eventually.of_forall fun _ h => False.elim (h hi)
    have hk : Continuous (fun r => ht r (P i)) := by unfold ht; fun_prop
    have h₀ : ev (sol M (v 0)) (P i) < ht 0 (P i) := by
      rw [hz]
      simpa [ht] using sub_pos.mp (ho i hi)
    exact ((ev_cont hm (P i)).eventually_lt hk.continuousAt h₀).mono fun _ h _ => h
  have hp : ∀ᶠ r in 𝓝[>] (0 : ℝ), 0 < r := self_mem_nhdsWithin
  filter_upwards [hp, hs.filter_mono nhdsWithin_le_nhds] with r hr hk
  refine empty_of_form hr hq.1 (fun j => ?_) hk
  rw [← me,sol_ok hd]

theorem realize {P : ι → Site} {T : Finset ℝ}
    (hx : Function.Injective (fun i => (P i).x)) :
    ∃ f : ι → Pt, Function.Injective f ∧ ∀ q, Facet P T q → Delaunay f q := by
  have hh : ∀ᶠ r in 𝓝[>] (0 : ℝ), ∀ q : Quad ι, Facet P T q →
      Delaunay (placed r ∘ P) q := by
    apply (all_near _).mpr
    intro q
    by_cases hq : Facet P T q
    · exact (facet_near hq).mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (hq h)
  obtain ⟨r,hr⟩ := hh.exists
  exact ⟨placed r ∘ P,fun _ _ h => hx (congrArg Prod.fst h),hr⟩

end
end EpsNets3D.Branch
