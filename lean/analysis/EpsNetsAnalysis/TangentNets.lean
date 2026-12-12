module

public import EpsNetsAnalysis.TangentMiddle

@[expose] public section

namespace EpsNets3D.TangentBucket
noncomputable section
open scoped Classical
open Finset

open Alternation

open SampleBound BinaryGrid
variable {α : Type}

theorem inside_iff (A : Test) (p : Pt) :
    inside A p ↔ (p.1-A.1)^2 + (A.2.val*p.2-1)^2 < 1 := by
  let d := p.1-A.1
  let w := W A.2.val p.2
  let r := A.2.val*p.2
  constructor
  · intro h
    have b : -w < d ∧ d < w := by unfold inside horizontal at h; unfold w d; constructor <;> linarith
    have wpos : 0 < w := by linarith
    have sq : w^2 = r*(2-r) := Real.sq_sqrt (Real.sqrt_pos.mp wpos).le
    change d^2 + (r-1)^2 < _
    linarith only [sq,mul_pos (sub_pos.mpr b.2) (show 0 < w+d by linarith)]
  · intro h
    change d^2 + (r-1)^2 < 1 at h
    have e : d^2 < r*(2-r) := by linarith
    have sq : w^2 = r*(2-r) := Real.sq_sqrt ((sq_nonneg d).trans e.le)
    have wp : 0 ≤ w := Wnonneg _ _
    have b : -w < d ∧ d < w := by constructor <;> nlinarith
    unfold w d at b
    unfold inside horizontal
    constructor <;> linarith

theorem growth (g : α → Pt) : Growth (fun A x => inside A (g x)) 25 := by
  suffices LinearTest (fun A x => inside A (g x)) 5 from
    (this.growth 3 (by decide)).weaken (by decide)
  refine ⟨fun x => ![(g x).1,(g x).2,(g x).1^2,(g x).2^2,1],?_⟩
  intro A
  refine ⟨functional5 (2*A.1) (2*A.2.val) (-1) (-(A.2.val^2)) (-(A.1^2)),?_⟩
  intro x
  simp [inside_iff,functional5]
  constructor <;> intro h <;> linarith

def cost := 4 * (6*(Icc (-9:ℤ) 9).card) * budget (6*(Icc (-9:ℤ) 9).card)

theorem normal_net (g : α → Pt) {ε : ℝ} (he : 0 < ε) (P : Finset α) (hp : P.Nonempty) :
    ∃ N, StrongNetAtLeast (fun A x => inside A (g x)) ε P N ∧ (N.card:ℝ) ≤ cost/ε := by
  have h : 1 ≤ 6*(Icc (-9:ℤ) 9).card := by
    have h' : 0 < (Icc (-9:ℤ) 9).card := card_pos.mpr ⟨0,by norm_num⟩
    omega
  obtain ⟨N,hN,sz⟩ := Sparse.net (R := fun A x => inside A (g x)) (fun ht hf => sparse g ht hf) h (growth g) he P hp
  exact ⟨N,hN,by unfold cost; push_cast at sz ⊢; exact sz⟩

def normal (A B u : ℝ) (p : Pt) : Pt := (p.1/A,(p.2-u)/B)

theorem normalised {A B u : ℝ} (_hA : 0 < A) (hB : 0 < B) (E : SemiAxisEllipse2 ℝ)
    (ha : E.a = A) (hy : E.cy = u+E.b) (hl : B ≤ E.b) (hh : E.b ≤ 3/2*B) :
    ∃ T : Test, ∀ p, E.contains p ↔ inside T (normal A B u p) := by
  have g : valid (B/E.b) := ⟨(le_div_iff₀ E.b_pos).mpr (by linarith),
    (div_le_iff₀ E.b_pos).mpr (by linarith)⟩
  refine ⟨(E.cx/A,⟨B/E.b,g⟩),?_⟩
  intro p
  rw [inside_iff]
  have e : B/E.b*((p.2-u)/B)-1 = (p.2-E.cy)/E.b := by
    have := E.b_pos
    rw [hy]; field_simp; ring
  simp only [normal,SemiAxisEllipse2.contains,ha,e,← sub_div, sq]

def restricted (A B u : ℝ) (E : SemiAxisEllipse2 ℝ) :=
  E.a = A ∧ E.cy = u+E.b ∧ B ≤ E.b ∧ E.b ≤ 2*B

def bucket (A B u : ℝ) (E : {E // restricted A B u E}) := E.val.contains

theorem bucket_net {A B ε : ℝ} (hA : 0 < A) (hB : 0 < B) (u : ℝ) (he : 0 < ε)
    (P : Finset Pt) (hp : P.Nonempty) :
    ∃ N, StrongNetAtLeast (bucket A B u) ε P N ∧ (N.card:ℝ) ≤ 2*cost/ε := by
  obtain ⟨L,hL,cL⟩ := normal_net (normal A B u) he P hp
  obtain ⟨U,hU,cU⟩ := normal_net (normal A (4/3*B) u) he P hp
  refine ⟨L ∪ U,⟨union_subset hL.1 hU.1,?_⟩,?_⟩
  · intro E hh
    obtain ⟨e,ey,hl,hu⟩ := E.property
    change ε*P.card ≤ ((P.filter E.val.contains).card : ℝ) at hh
    by_cases h : E.val.b ≤ 3/2*B
    · obtain ⟨T,rep⟩ := normalised hA hB E.val e ey hl h
      have eq := funext fun p => propext (rep p)
      rw [eq] at hh
      obtain ⟨x,hx,hit⟩ := hL.2 T hh
      exact ⟨x,mem_union_left _ hx,(rep x).mpr hit⟩
    · obtain ⟨T,rep⟩ := normalised hA (by positivity : 0 < 4/3*B) E.val e ey
        (by linarith) (by linarith)
      have eq := funext fun p => propext (rep p)
      rw [eq] at hh
      obtain ⟨x,hx,hit⟩ := hU.2 T hh
      exact ⟨x,mem_union_right _ hx,(rep x).mpr hit⟩
  · have h : ((L ∪ U).card:ℝ) ≤ L.card+(U.card:ℝ) := by exact_mod_cast card_union_le L U
    rw [mul_div_assoc]
    linarith

def fixed (A c u : ℝ) (E : {E : SemiAxisEllipse2 ℝ // E.a = A ∧ E.cy = u+E.b ∧ E.isFat c}) :=
  E.val.contains

theorem fixed_net {A c ε : ℝ} (hA : 0 < A) (hc : 1 ≤ c) (u : ℝ) (he : 0 < ε)
    (P : Finset Pt) (hp : P.Nonempty) :
    ∃ N, StrongNetAtLeast (fixed A c u) ε P N ∧
      (N.card:ℝ) ≤ (1+2*lg c)*(2*cost)/ε := by
  have pc : 0 < c := by linarith
  let B := fun i : ℕ => 2^i*(A/c)
  have pb (i : ℕ) : 0 < B i := by unfold B; positivity
  choose N hN sz using (fun i => bucket_net hA (pb i) u he P hp)
  obtain ⟨m,hm,hnext⟩ := exists_nat_pow_near (x := c^2) (y := (2:ℝ)) (one_le_pow₀ hc) (by norm_num)
  have ub : (m:ℝ) ≤ 2*lg c := by
    have e := lg_mono (by positivity) hm
    rw [lg_pow] at e
    unfold lg at *
    rw [Real.log_pow] at e
    push_cast at e
    simpa [mul_div_assoc] using e
  refine ⟨(range (m+1)).biUnion N,⟨?_,?_⟩,?_⟩
  · intro x hx
    obtain ⟨i,_,hx⟩ := mem_biUnion.mp hx
    exact (hN i).1 hx
  · intro E hE
    obtain ⟨ha,hy,hl,hu⟩ := E.property
    rw [ha] at hl hu
    have h0 : 1 ≤ E.val.b / (A/c) := by
      rw [le_div_iff₀ (by positivity),one_mul,div_le_iff₀ pc]
      linarith
    obtain ⟨i,hi,hii⟩ := exists_nat_pow_near h0 (by norm_num : (1:ℝ) < 2)
    rw [le_div_iff₀ (by positivity)] at hi
    rw [div_lt_iff₀ (by positivity),pow_succ'] at hii
    have le : (2:ℝ)^i ≤ c^2 := by
      apply le_of_mul_le_mul_right _ (div_pos hA pc)
      apply hi.trans
      exact hu.trans (le_of_eq (by field_simp))
    have hm' : i < m+1 := by
      by_contra! h
      have e := pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) h
      exact hnext.not_ge (e.trans le)
    have hh : restricted A (B i) u E.val :=
      ⟨ha,hy,hi,by unfold B; linarith⟩
    obtain ⟨x,hx,h⟩ := (hN i).2 ⟨E.val,hh⟩ hE
    exact ⟨x,mem_biUnion.mpr ⟨i,mem_range.mpr hm',hx⟩,h⟩
  · have le : (((range (m+1)).biUnion N).card : ℝ) ≤ ∑ i ∈ range (m+1), ((N i).card:ℝ) := by
      exact_mod_cast (card_biUnion_le (s := range (m+1)) (t := N))
    have le' := le.trans (sum_le_sum fun i _ => sz i)
    rw [sum_const,card_range,nsmul_eq_mul] at le'
    apply le'.trans
    rw [mul_div_assoc (1+2*lg c)]
    apply mul_le_mul_of_nonneg_right _ (by positivity)
    push_cast
    linarith

/-- 在同一水平线上逐点隔离，给出单桶线性阶的反向不等式。 -/
theorem bucket_lower {A B ε : ℝ} (hA : 0 < A) (hB : 0 < B) (u : ℝ) (he : 0 < ε) (hu : ε ≤ 1) :
    ∃ P : Finset Pt, P.Nonempty ∧ P.card = ⌊1/ε⌋₊ ∧
      ∀ N, StrongNetAtLeast (bucket A B u) ε P N → P ⊆ N := by
  let p := fun i : ℕ => (2*i*A,u+B)
  let P := (range ⌊1/ε⌋₊).image p
  have inj : Function.Injective p := by
    intro i j eq
    have g : 2*(i:ℝ)*A = 2*j*A := congrArg Prod.fst eq
    exact_mod_cast mul_left_cancel₀ (by norm_num : (2:ℝ) ≠ 0) (mul_right_cancel₀ hA.ne' g)
  have sz : P.card = ⌊1/ε⌋₊ := by simp [P,card_image_of_injective _ inj]
  have pos : 0 < ⌊1/ε⌋₊ := Nat.floor_pos.mpr ((le_div_iff₀ he).mpr (by linarith))
  refine ⟨P,card_pos.mp (by rwa [sz]),sz,?_⟩
  intro N hn x hx
  obtain ⟨i,hi,rfl⟩ := mem_image.mp hx
  let E : SemiAxisEllipse2 ℝ := ⟨2*i*A,u+B,A,B,hA,hB⟩
  let T : {E // restricted A B u E} := ⟨E,rfl,rfl,le_rfl,by dsimp [E]; linarith⟩
  have iff (j : ℕ) : bucket A B u T (p j) ↔ j = i := by
    change E.contains _ ↔ _
    simp only [E,SemiAxisEllipse2.contains,p,sub_self,zero_div,zero_mul,add_zero,
      ← sub_mul,mul_div_cancel_right₀ _ hA.ne']
    constructor
    · intro h
      rcases lt_trichotomy j i with e|e|e
      · nlinarith [show (j:ℝ)+1 ≤ i by exact_mod_cast e]
      · exact e
      · nlinarith [show (i:ℝ)+1 ≤ j by exact_mod_cast e]
    · intro h; simp [h]
  have heavy : ε*P.card ≤ ((P.filter (bucket A B u T)).card:ℝ) := by
    have l : 1 ≤ (P.filter (bucket A B u T)).card := card_pos.mpr
      ⟨p i,mem_filter.mpr ⟨mem_image_of_mem _ hi,(iff i).mpr rfl⟩⟩
    rw [sz]
    apply le_trans _ (show (1:ℝ) ≤ (P.filter (bucket A B u T)).card by exact_mod_cast l)
    linarith [(le_div_iff₀ he).mp (Nat.floor_le (show 0 ≤ 1/ε by positivity))]
  obtain ⟨y,hy,hit⟩ := hn.2 T heavy
  obtain ⟨j,_,rfl⟩ := mem_image.mp (hn.1 hy)
  rwa [← (iff j).mp hit]

end
end EpsNets3D.TangentBucket
