/-
  The diagonal switch network and its unit-ball net bound. See notes 92, 96.
-/
module
public import EpsNetsAnalysis.PrefixSwitch
public import EpsNetsAnalysis.GridCorners

@[expose] public section
namespace EpsNets3D.SwitchNet
noncomputable section
open Finset PrefixSwitch GridCorners
open scoped Classical

abbrev Word (k : ℕ) := Fin k → Bool
abbrev Label (k : ℕ) := {z : Fin k × Word k // z.2 z.1 = false}

variable {k : ℕ}
abbrev idx (z : Label k) := z.val.1
abbrev spec (z : Label k) := z.val.2

private def tag (i : Fin k) (s : Word k) : Label k :=
  ⟨(i,fun j => if j=i then false else s j),by simp⟩
private def fill (z : Label k) (b : Bool) : Word k :=
  fun j => if j=idx z then b else spec z j

private lemma erase (z : Label k) (b : Bool) :
    tag (idx z) (fill z b) = z := by
  apply Subtype.ext
  refine Prod.ext (by rfl) ?_
  funext j
  by_cases he : j = idx z
  · rw [he]
    simpa [tag,idx] using z.property.symm
  change (if j=idx z then false else fill z b j) = spec z j
  simp [fill,he]

private def split : (Fin k × Word k) ≃ (Label k × Bool) where
  toFun t := (tag t.1 t.2,t.2 t.1)
  invFun u := (idx u.1,fill u.1 u.2)
  left_inv t := by
    refine Prod.ext (by rfl) ?_
    funext j
    by_cases h : j=t.1 <;> simp [fill,idx,spec,tag,h]
  right_inv u := by
    apply Prod.ext
    · exact erase u.1 u.2
    · simp [fill]

theorem count (k : ℕ) : 2*Fintype.card (Label k) = k*2^k := by
  have h := Fintype.card_congr (split (k := k))
  rw [mul_comm]
  simpa [Fintype.card_prod,Word,Fintype.card_fun] using h.symm

private def flip (S : Finset (Label k)) (i : Fin k) (s : Word k) : Word k :=
  fun j => if j=i ∧ tag i s ∈ S then !(s j) else s j

private lemma tag_flip (S : Finset (Label k)) (i : Fin k) (s : Word k) :
    tag i (flip S i s) = tag i s := by
  apply Subtype.ext
  refine Prod.ext (by rfl) ?_
  funext j
  by_cases h : j=i <;> simp [tag,h,flip]

private lemma invol (S : Finset (Label k)) (i : Fin k) : Function.Involutive (flip S i) := by
  intro s
  funext j
  change (if j=i ∧ tag i (flip S i s) ∈ S then !(flip S i s j) else flip S i s j) = s j
  rw [tag_flip]
  by_cases h : j=i ∧ tag i s ∈ S <;> simp [flip,h]

private def run (S : Finset (Label k)) : ℕ → Equiv.Perm (Word k)
| 0 => 1
| r+1 => if h : r < k then
    (invol S ⟨r,h⟩).toPerm _ * run S r
  else run S r

private lemma step (S : Finset (Label k)) (i : Fin k) (s : Word k) :
    run S (i.val+1) s = flip S i (run S i.val s) := by
  simp only [run,i.isLt,↓reduceDIte,Equiv.Perm.mul_apply]
  rfl

private lemma unchanged (S : Finset (Label k)) (s : Word k) (j : Fin k) (r : ℕ)
    (h : r ≤ j.val) : run S r s j = s j := by
  induction r with
  | zero => rfl
  | succ r ih =>
    let i : Fin k := ⟨r,by omega⟩
    have e : j ≠ i := by intro hh; have he := congrArg Fin.val hh; dsimp [i] at he; omega
    rw [step S i]
    change (if j=i ∧ _ then _ else run S r s j) = _
    simp only [e,false_and,↓reduceIte]
    exact ih (by omega)

private lemma done (S : Finset (Label k)) (s : Word k) (j : Fin k) (r : ℕ)
    (h : j.val < r) (hr : r ≤ k) :
    run S r s j = run S (j.val+1) s j := by
  induction r with
  | zero => omega
  | succ r ih =>
    rcases Nat.eq_or_lt_of_le (Nat.le_of_lt_succ h) with he | he
    · rw [he]
    let i : Fin k := ⟨r,by omega⟩
    have e : j ≠ i := by intro hh; have de := congrArg Fin.val hh; dsimp [i] at de; omega
    rw [step S i]
    change (if j=i ∧ _ then _ else run S r s j) = _
    simp only [e,false_and,↓reduceIte]
    exact ih he (by omega)

private def Hit (z : Label k) (s t : Word k) : Prop :=
  (∀ j, j < idx z → spec z j = t j) ∧ (∀ j, idx z < j → spec z j = s j) ∧
    s (idx z) = t (idx z)

private lemma visit (S : Finset (Label k)) (z : Label k) (s : Word k) :
    Hit z s (run S k s) ↔ tag (idx z) (run S (idx z).val s) = z ∧ z ∉ S := by
  let i := idx z
  have hl (j : Fin k) (h : j < i) : run S k s j = run S i.val s j :=
    (done S s j k j.isLt le_rfl).trans (done S s j i.val h i.isLt.le).symm
  have hh (j : Fin k) (h : i < j) : run S i.val s j = s j :=
    unchanged S s j i.val (Fin.le_def.mp h.le)
  have mid : s i = run S k s i ↔ tag i (run S i.val s) ∉ S := by
    rw [done S s i k i.isLt le_rfl,step]
    by_cases hc : tag i (run S i.val s) ∈ S <;>
      simp [flip,hc,unchanged S s i i.val le_rfl]
  constructor
  · rintro ⟨a,b,c⟩
    have he : tag i (run S i.val s) = z := by
      apply Subtype.ext
      refine Prod.ext (by rfl) ?_
      funext j
      rcases lt_trichotomy j i with h|h|h
      · simpa [tag,h.ne,spec] using ((a j h).trans (hl j h)).symm
      · rw [h]
        simpa [tag,i,idx] using z.property.symm
      · simpa [tag,h.ne',spec] using (hh j h).trans (b j h).symm
    exact ⟨he,he ▸ (mid.mp c)⟩
  · rintro ⟨a,b⟩
    have he (j : Fin k) (h : j ≠ i) : run S i.val s j = spec z j := by
      have hh' := congrArg (fun z => spec z j) a
      change (if j=i then false else run S i.val s j) = _ at hh'
      simpa only [h,↓reduceIte] using hh'
    refine ⟨fun j h => (he j h.ne).symm.trans (hl j h).symm,
      fun j h => (he j h.ne').symm.trans (hh j h), mid.mpr ?_⟩
    exact fun h => b (a ▸ h)

private def originOf (S : Finset (Label k)) (z : Label k) (b : Bool) :=
  (run S (idx z).val).symm (fill z b)

private lemma twice (S : Finset (Label k)) (z : Label k) (b : Bool) (hz : z ∉ S) :
    Hit z (originOf S z b) (run S k (originOf S z b)) := by
  apply (visit S z _).mpr
  exact ⟨by rw [originOf,Equiv.apply_symm_apply,erase],hz⟩

private lemma pair_inj (S : Finset (Label k)) (z : Label k) :
    Function.Injective (originOf S z) := by
  intro a b h
  have he := (run S (idx z).val).symm.injective h
  simpa [fill] using congrFun he (idx z)

private def traceAt (S : Finset (Label k)) (s : Word k) : Finset (Label k) :=
  univ.filter fun z => Hit z s (run S k s)

private lemma route_size (S : Finset (Label k)) {r : ℕ}
    (h : ∀ s, (traceAt S s).card ≤ r) :
    2 * (Fintype.card (Label k)-S.card) ≤ 2^k*r := by
  let T := (univ : Finset (Label k)) \ S
  let f : (Label k × Bool) → Σ _ : Word k, Label k :=
    fun z => ⟨originOf S z.1 z.2,z.1⟩
  have h₀ : (T ×ˢ (univ : Finset Bool)).card ≤ (univ.sigma (traceAt S)).card := by
    apply card_le_card_of_injOn f
    · intro z hz
      have hs := (mem_sdiff.mp (mem_product.mp hz).1).2
      exact mem_sigma.mpr ⟨mem_univ _,mem_filter.mpr ⟨mem_univ _, twice S _ _ hs⟩⟩
    · rintro ⟨z,b⟩ _ ⟨w,c⟩ _ he
      have h₁ : z = w := congrArg (fun x => x.2) he
      subst w
      have h₂ : b=c := pair_inj S z (congrArg Sigma.fst he)
      rw [h₂]
  rw [card_sigma] at h₀
  have h₁ := h₀.trans (sum_le_card_nsmul _ _ r (fun x _ => h x))
  simp [T,card_sdiff_of_subset (subset_univ S),mul_comm] at h₁ ⊢
  exact h₁

private def extend (s : Word k) (n : ℕ) : Bool :=
  if h : n < k then s ⟨n,h⟩ else false

private lemma realize (k : ℕ) :
    ∃ f : Label k → Point, ∃ c : Word k → Word k → Point,
      Function.Injective f ∧
      (∀ s t, sqDist pole (c s t) < 1) ∧
      (∀ z s t, sqDist (f z) (c s t) < 1 ↔ Hit z s t) := by
  obtain ⟨f,g,hg,hf⟩ := diagonal_units k (fun z : Label k => (idx z).val)
    (fun z => (idx z).isLt) (fun z => extend (spec z)) (fun z => extend (spec z))
    (fun p : Word k × Word k => extend p.1) (fun p => extend p.2)
  have ha (z : Label k) (s t : Word k) : sqDist (f z) (g (s,t)) < 1 ↔ Hit z s t := by
    rw [← sub_neg, (hf z (s,t)).2]
    simp only [extend,(idx z).isLt,↓reduceDIte,Fin.eta]
    constructor
    · rintro ⟨a,b,d⟩
      refine ⟨?_,?_,d⟩
      · intro j hj
        simpa only [j.isLt,↓reduceDIte,Fin.eta] using a j.val hj
      · intro j hj
        simpa only [j.isLt,↓reduceDIte,Fin.eta] using b j.val hj j.isLt
    · rintro ⟨a,b,d⟩
      refine ⟨?_,?_,d⟩
      · intro j hj
        have he := hj.trans (idx z).isLt
        simpa only [he,↓reduceDIte] using a ⟨j,he⟩ hj
      · intro j hj hk
        simpa only [hk,↓reduceDIte] using b ⟨j,hk⟩ hj
  refine ⟨f,fun s t => g (s,t),?_,fun s t => hg (s,t),ha⟩
  intro z w he
  by_contra hw
  let S := ({w} : Finset (Label k))
  let s := originOf S z false
  have hz : Hit z s (run S k s) := twice S z false (by simpa [S] using hw)
  have hh := (ha z s _).mpr hz
  rw [he,ha] at hh
  exact ((visit S w s).mp hh).2 (by simp [S])

private def move (p : Point) : Point := ⟨p.1,p.2.1,p.2.2-1⟩
private def unit (q : Point) : ContinuousBall3 ℝ := ⟨q.1,q.2.1,q.2.2-1,1,by norm_num⟩
private lemma moved (p q : Point) :
    (unit q).contains (move p) ↔ sqDist p q < 1 := by
  simp [unit,move,sqDist,ContinuousBall3.contains,pow_two]

/-- At threshold r/N for any positive integer r a net has size at least
(k-r+1)*2^(k-1). All the witnessing unit balls contain the origin. -/
theorem switch_net (k : ℕ) (hk : 0 < k) :
    ∃ P : Finset Point, 2 * P.card = k*2^k ∧
      ∀ r : ℕ, 0 < r → ∀ S, StrongNetAtLeast commonUnits ((r:ℝ)/P.card) P S →
        k*2^k ≤ 2*S.card + 2^k*(r-1) := by
  obtain ⟨f,c,hf,hc,ha⟩ := realize k
  let g := move ∘ f
  have hg : Function.Injective g := by
    intro a b h
    apply hf
    simpa [g,move,Prod.mk.injEq,Prod.ext_iff] using h
  let P := univ.image g
  have hp : P.card = Fintype.card (Label k) := by
    rw [show P = univ.image g by rfl,card_image_of_injective _ hg,card_univ]
  have hsize : 2*P.card = k*2^k := hp ▸ count k
  have hpos : (0:ℝ) < P.card := by
    have : 0 < k*2^k := by positivity
    have : 0 < P.card := by omega
    positivity
  refine ⟨P,hsize,?_⟩
  intro r hr S net
  let T := univ.filter fun z => g z ∈ S
  have low : T.card ≤ S.card := by
    rw [← card_image_of_injective T hg]
    exact card_le_card (by
      intro p h
      obtain ⟨z,hz,rfl⟩ := mem_image.mp h
      exact (mem_filter.mp hz).2)
  have hs : ∀ s, (traceAt T s).card ≤ r-1 := by
    intro s
    by_contra! he
    let t := run T k s
    have h₀ : (unit (c s t)).contains (0,0,0) := by
      simpa [move,pole] using (moved pole (c s t)).mpr (hc s t)
    let B : {B : ContinuousBall3 ℝ // B.rSq = 1 ∧ B.contains (0,0,0)} :=
      ⟨unit (c s t),rfl,h₀⟩
    have test (z : Label k) : commonUnits B (g z) ↔ Hit z s t :=
      (moved (f z) (c s t)).trans (ha z s t)
    have sub : (traceAt T s).image g ⊆ P.filter (commonUnits B) := by
      intro p h
      obtain ⟨z,hz,rfl⟩ := mem_image.mp h
      exact mem_filter.mpr ⟨mem_image_of_mem _ (mem_univ _),
        (test z).mpr (mem_filter.mp hz).2⟩
    have heav : r ≤ (P.filter (commonUnits B)).card := by
      have h := card_le_card sub
      rw [card_image_of_injective _ hg] at h
      omega
    obtain ⟨p,hp',hb⟩ := net.2 B (by
      rw [div_mul_cancel₀ _ hpos.ne']
      exact_mod_cast heav)
    obtain ⟨z,_,rfl⟩ := mem_image.mp (net.1 hp')
    exact ((visit T z s).mp ((test z).mp hb)).2 (mem_filter.mpr ⟨mem_univ _,hp'⟩)
  have hh := route_size T hs
  rw [← hp] at hh
  omega

theorem half_the_labels (m : ℕ) (hm : 0 < m) :
    ∃ P : Finset Point, P.card = m*2^(2*m) ∧
      ∀ S, StrongNetAtLeast commonUnits (1/(2:ℝ)^(2*m)) P S →
        (m+1)*2^(2*m) ≤ 2*S.card := by
  obtain ⟨P,hp,hh⟩ := switch_net (2*m) (by omega)
  have hs : P.card = m*2^(2*m) := by rw [mul_assoc] at hp; omega
  refine ⟨P,hs,?_⟩
  intro S h
  have hm' : (0:ℝ) < m := by exact_mod_cast hm
  have he : (m:ℝ) / P.card = 1/(2:ℝ)^(2*m) := by
    rw [hs,Nat.cast_mul,Nat.cast_pow,Nat.cast_ofNat]
    field_simp
  rw [← he] at h
  have ha := hh m hm S h
  have ht : 2^(2*m)*(m-1) + 2^(2*m) = m*2^(2*m) := by
    rw [mul_comm m,← Nat.mul_succ, show (m-1).succ = m by omega]
  rw [mul_assoc] at ha
  rw [add_mul,one_mul]
  omega

end
end EpsNets3D.SwitchNet
