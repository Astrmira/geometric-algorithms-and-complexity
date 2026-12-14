module

public import EpsNetsAnalysis.Transversals.Remaining.SiteSigns
public import EpsNetsAnalysis.Transversals.Progress.Seven

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} {v : I → Space 4} {S T F : Finset I} {x y z : I}

abbrev Plane := Form 4

def val (v : I → Space 4) (p : Plane) (i : I) := eval p (v i)
variable {a b : Plane}

@[simp] theorem val_add (v : I → Space 4) (a b : Plane) (i : I) :
    val v (a+b) i = val v a i + val v b i := eval_add _ _ _

@[simp] theorem val_smul (v : I → Space 4) (c : ℝ) (a : Plane) (i : I) :
    val v (c • a) i = c * val v a i := eval_smul _ _ _

@[simp] theorem val_sub (v : I → Space 4) (a b : Plane) (i : I) :
    val v (a-b) i = val v a i - val v b i := by
  rw [sub_eq_add_neg,← neg_one_smul ℝ b,val_add,val_smul]
  ring

@[simp] theorem val_zero (v : I → Space 4) (i : I) : val v 0 i = 0 := by
  simp [val,eval]

def const (r : ℝ) : Plane := (0,r)
@[simp] theorem val_const (v : I → Space 4) (r : ℝ) (i : I) : val v (const r) i = r := by
  simp [val,eval,const]

theorem val_sum {J : Type} (v : I → Space 4) (s : Finset J) (p : J → Plane) (i : I) :
    val v (∑ j ∈ s, p j) i = ∑ j ∈ s, val v (p j) i := by
  induction s using Finset.induction_on with
  | empty => simp
  | @insert j t h ih => simp [h,ih]

def Exposes (v : I → Space 4) (a : Plane) (S : Finset I) :=
  (∀ i ∈ S, val v a i = 0) ∧ (∀ i, i ∉ S → val v a i < 0)

def Face (v : I → Space 4) (S : Finset I) := ∃ a, Exposes v a S

def Cut (v : I → Space 4) (S : Finset I) :=
  ∃ a, (∀ i ∈ S, 0 < val v a i) ∧ (∀ i, i ∉ S → val v a i < 0)

structure Hull [Fintype I] (v : I → Space 4) : Prop where
  count : Fintype.card I = 11
  gp : General v univ
  vertex : ∀ i, Face v {i}

def Covered (v : I → Space 4) : Prop :=
  ∀ S : Finset I, S.card = 4 → ∃ T ⊆ S, T.card = 3 ∧ Cut v T

theorem Exposes.le (e : Exposes v a S) (i : I) : val v a i ≤ 0 := by
  by_cases t : i ∈ S
  · exact (e.1 _ t).le
  exact (e.2 i t).le

theorem Exposes.zero (e : Exposes v a S) (i : I) : val v a i = 0 ↔ i ∈ S := by
  exact ⟨fun h => by by_contra hn;exact (e.2 _ hn).ne h, e.1 _⟩

variable [Fintype I]

theorem Hull.interp (g : Hull v) (n : S.card ≤ 5) (f : I → ℝ) :
    ∃ a, ∀ i ∈ S, val v a i = f i :=
  g.gp S (subset_univ _) n f

theorem Hull.unique (g : Hull v) (n : S.card = 5)
    (h : ∀ i ∈ S, val v a i = val v b i) : a = b := by
  have sur : Function.Surjective (trial v S) := by
    intro f
    obtain ⟨p,hp⟩ := g.interp n.le (fun i => if hi : i ∈ S then f ⟨i,hi⟩ else 0)
    refine ⟨p,funext fun i => ?_⟩
    change val v p i.val = _
    rw [hp i.val i.property,dite_eq_left i.property]
  have inj : Function.Injective (trial v S) := by
    exact (LinearMap.injective_iff_surjective_of_finrank_eq_finrank
      (by simp [Form,Module.finrank_prod,n,Space]) (f := trial v S)).mpr sur
  exact inj (funext fun i => h _ i.property)

theorem Hull.small (g : Hull v) (ne : a ≠ 0)
    (h : ∀ i ∈ S, val v a i = 0) : S.card ≤ 4 := by
  by_contra! f
  obtain ⟨T,u,t⟩ := exists_subset_card_eq (s:=S) (n:=5) f
  exact ne (g.unique t fun i k => by rw [h i (u k),val_zero])

theorem Hull.outside (g : Hull v) (n : S.card < 11) : ∃ i, i ∉ S := by
  by_contra! h
  have eq : S = univ := eq_univ_iff_forall.mpr h
  rw [eq,card_univ,g.count] at n
  omega

end
end EpsNets3D.Transversals.Eleven
