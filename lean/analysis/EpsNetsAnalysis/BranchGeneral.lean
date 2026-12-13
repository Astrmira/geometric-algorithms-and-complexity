/-
  Eliminate accidental coplanar quadruples and cospherical quintuples.
  For each determinant move toward one configuration where it is nonzero,
  avoiding the finitely many roots near the initial configuration.
-/
module
public import EpsNetsAnalysis.BranchPerturb
public import Mathlib.Algebra.Polynomial.Roots

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

open Polynomial

abbrev Five (ι : Type) := Fin 5 → ι
abbrev Mat5 := Matrix (Fin 5) (Fin 5) ℝ
abbrev Vec5 := Fin 5 → ℝ

variable {ι : Type}

def matrix5 (P : ι → Pt) (q : Five ι) : Mat5 :=
  Matrix.of fun i => ![1,(P (q i)).1,(P (q i)).2.1,(P (q i)).2.2,norm3 (P (q i))]

lemma det5_iff (M : Mat5) :
    M.det ≠ 0 ↔ ∀ c : Vec5, M *ᵥ c = 0 → c = 0 := by
  rw [← isUnit_iff_ne_zero, ← Matrix.isUnit_iff_isUnit_det,
    ← Matrix.mulVec_injective_iff_isUnit]
  constructor
  · exact fun h c hc => h (hc.trans (Matrix.mulVec_zero _).symm)
  · intro h v w hvw
    exact sub_eq_zero.mp (h _ (by rw [Matrix.mulVec_sub,hvw,sub_self]))

def Good4 (P : ι → Pt) (q : Quad ι) :=
  Function.Injective q → (matrix4 P q).det ≠ 0
def Good5 (P : ι → Pt) (q : Five ι) :=
  Function.Injective q → (matrix5 P q).det ≠ 0
def General (P : ι → Pt) := (∀ q, Good4 P q) ∧ ∀ q, Good5 P q

def blend (x y : ℝ) : ℝ[X] := (1-X)*C x+X*C y

lemma avoid_roots {k : ℕ} (A : ℝ → Matrix (Fin k) (Fin k) ℝ)
    (M : Matrix (Fin k) (Fin k) ℝ[X])
    (he : ∀ t : ℝ, (evalRingHom t).mapMatrix M = A t)
    (h : ∃ t, (A t).det ≠ 0) :
    ∀ᶠ s in 𝓝[>] (0 : ℝ), (A s).det ≠ 0 := by
  have hi (t : ℝ) : eval t M.det = (A t).det := by
    change evalRingHom t M.det = _
    rw [RingHom.map_det,he]
  obtain ⟨t,h₀⟩ := h
  have hd : M.det ≠ 0 := by
    intro hz
    rw [← hi,hz,eval_zero] at h₀
    contradiction
  filter_upwards [Split.fresh M.det.roots.toFinset 0] with s hne
  intro hs
  apply hne
  rw [Multiset.mem_toFinset,mem_roots hd]
  exact (hi s).trans hs

lemma on_line_four (P Q : ι → Pt) (q : Quad ι)
    (h : ∃ t, (matrix4 (move P Q t) q).det ≠ 0) :
    ∀ᶠ t in 𝓝[>] (0 : ℝ), (matrix4 (move P Q t) q).det ≠ 0 := by
  let R (i : Fin 4) : Fin 4 → ℝ[X] := ![1,
    blend (P (q i)).1 (Q (q i)).1, blend (P (q i)).2.1 (Q (q i)).2.1,
    blend (P (q i)).2.2 (Q (q i)).2.2]
  apply avoid_roots (fun t => matrix4 (move P Q t) q) (Matrix.of R) _ h
  intro t
  ext i j
  fin_cases j <;>
    simp [R,blend,matrix4,coords,row,move] <;> ring

lemma on_line_five (P Q : ι → Pt) (q : Five ι)
    (h : ∃ t, (matrix5 (move P Q t) q).det ≠ 0) :
    ∀ᶠ t in 𝓝[>] (0 : ℝ), (matrix5 (move P Q t) q).det ≠ 0 := by
  let R (i : Fin 5) : Fin 5 → ℝ[X] :=
    let x := blend (P (q i)).1 (Q (q i)).1
    let y := blend (P (q i)).2.1 (Q (q i)).2.1
    let z := blend (P (q i)).2.2 (Q (q i)).2.2
    ![1,x,y,z,x^2+y^2+z^2]
  apply avoid_roots (fun t => matrix5 (move P Q t) q) (Matrix.of R) _ h
  intro t
  ext i j
  fin_cases j <;>
    simp [R,blend,matrix5,norm3,move] <;> ring

def test4 : Quad Pt := ![(0,0,0),(1,0,0),(0,1,0),(0,0,1)]
def test5 : Five Pt := ![(0,0,0),(1,0,0),(0,1,0),(0,0,1),(2,0,0)]

lemma exists4 (q : Quad ι) (hq : Function.Injective q) (P : ι → Pt) :
    (matrix4 (Function.extend q test4 P) q).det ≠ 0 := by
  apply det_of_indep
  intro a b c d he
  have h₀ := he 0
  have h₁ := he 1
  have h₂ := he 2
  have h₃ := he 3
  simp [Function.comp,hq.extend_apply,test4] at h₀ h₁ h₂ h₃
  exact ⟨by linarith,by linarith,by linarith,by linarith⟩

lemma exists5 (q : Five ι) (hq : Function.Injective q) (P : ι → Pt) :
    (matrix5 (Function.extend q test5 P) q).det ≠ 0 := by
  rw [det5_iff]
  intro c hc
  have h₀ := congrFun hc 0
  have h₁ := congrFun hc 1
  have h₂ := congrFun hc 2
  have h₃ := congrFun hc 3
  have h₄ := congrFun hc 4
  simp [matrix5,hq.extend_apply,test5,norm3,mulVec,dotProduct,Fin.sum_univ_succ]
    at h₀ h₁ h₂ h₃ h₄
  funext j
  fin_cases j <;> simp <;> linarith

abbrev Test (ι : Type) := Quad ι ⊕ Five ι

def passed (P : ι → Pt) : Test ι → Prop
  | .inl q => Good4 P q
  | .inr q => Good5 P q

lemma passed_stable (P Q : ι → Pt) (e : Test ι) (he : passed P e) :
    ∀ᶠ t in 𝓝[>] (0 : ℝ), passed (move P Q t) e := by
  cases e with
  | inl q =>
    by_cases hq : Function.Injective q
    · have h := on_line_four P Q q ⟨0, by simpa using he hq⟩
      exact h.mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (hq h)
  | inr q =>
    by_cases hq : Function.Injective q
    · have h := on_line_five P Q q ⟨0, by simpa using he hq⟩
      exact h.mono fun _ h _ => h
    · exact Eventually.of_forall fun _ h => False.elim (hq h)

lemma pass_new (P : ι → Pt) (e : Test ι) :
    ∃ Q : ι → Pt, ∀ᶠ t in 𝓝[>] (0 : ℝ), passed (move P Q t) e := by
  cases e with
  | inl q =>
    by_cases hq : Function.Injective q
    · let Q := Function.extend q test4 P
      have h := on_line_four P Q q ⟨1, by rw [move_one]; exact exists4 q hq P⟩
      exact ⟨Q,h.mono fun _ h _ => h⟩
    · exact ⟨P,Eventually.of_forall fun _ h => False.elim (hq h)⟩
  | inr q =>
    by_cases hq : Function.Injective q
    · let Q := Function.extend q test5 P
      have h := on_line_five P Q q ⟨1, by rw [move_one]; exact exists5 q hq P⟩
      exact ⟨Q,h.mono fun _ h _ => h⟩
    · exact ⟨P,Eventually.of_forall fun _ h => False.elim (hq h)⟩

variable [Fintype ι]

lemma perturb_many {P : ι → Pt} (hi : Function.Injective P) (s : Finset (Test ι)) :
    ∃ Q : ι → Pt, Function.Injective Q ∧ (∀ q, Delaunay P q → Delaunay Q q) ∧
      ∀ e ∈ s, passed Q e := by
  induction s using Finset.induction_on with
  | empty => exact ⟨P,hi,fun _ h => h,by simp⟩
  | @insert e s _ ih =>
    obtain ⟨Q,hQ,h₀,h₁⟩ := ih
    obtain ⟨R,hr⟩ := pass_new Q e
    have hs : ∀ᶠ t in 𝓝[>] (0 : ℝ), ∀ a ∈ s, passed (move Q R t) a :=
      (eventually_all_finset s).mpr fun a ha => passed_stable Q R a (h₁ a ha)
    have hp := (move_stable hQ R).filter_mono (nhdsWithin_le_nhds (s := Set.Ioi 0))
    obtain ⟨t,⟨hi',hc⟩,he,hall⟩ := (hp.and (hr.and hs)).exists
    refine ⟨move Q R t,hi',fun q h => hc q (h₀ q h),?_⟩
    intro a ha
    rcases Finset.mem_insert.mp ha with rfl | hh
    · exact he
    · exact hall a hh

theorem general_position {P : ι → Pt} (hi : Function.Injective P) :
    ∃ Q : ι → Pt, Function.Injective Q ∧ General Q ∧
      ∀ q, Delaunay P q → Delaunay Q q := by
  obtain ⟨Q,hj,hq,hg⟩ := perturb_many hi Finset.univ
  exact ⟨Q,hj,⟨fun q => hg (.inl q) (Finset.mem_univ _),
    fun q => hg (.inr q) (Finset.mem_univ _)⟩,hq⟩

theorem general_forcing (d : ℕ) (hd : 0 < d) :
    ∃ (ι : Type) (_ : Fintype ι) (P : ι → Pt), 5 ≤ Fintype.card ι ∧
      Function.Injective P ∧ General P ∧ Forces P d := by
  obtain ⟨ι,inst,P,hp,hi,hf⟩ := arbitrarily_small_independence (d+5) (by omega)
  obtain ⟨Q,hj,hg,hq⟩ := general_position hi
  have hl : 5 ≤ Fintype.card ι := by
    by_contra! h
    obtain ⟨i⟩ := Fintype.card_pos_iff.mp hp
    obtain ⟨q,hc,hs⟩ := hf {i} (by rw [Finset.card_singleton,mul_one]; omega)
    have eq : q 0 = q 1 := (Finset.mem_singleton.mp (hs 0)).trans
      (Finset.mem_singleton.mp (hs 1)).symm
    exact zero_ne_one (distinct hc.1 eq)
  refine ⟨ι,inst,Q,hl,hj,hg,?_⟩
  intro S hs
  obtain ⟨q,hc,he⟩ := hf S (hs.trans_le (Nat.mul_le_mul_right _ (by omega)))
  exact ⟨q,hq q hc,he⟩

end
end EpsNets3D.Branch
