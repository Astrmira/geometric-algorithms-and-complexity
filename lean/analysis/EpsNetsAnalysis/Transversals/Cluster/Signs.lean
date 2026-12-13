module

public import EpsNetsAnalysis.Transversals.Cluster.Lift

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}

variable {P : Particle m → Site} {V : Disk m → Circle}

def embed (P : Particle m → Site) (V : Disk m → Circle) (s δ : ℝ) : Node m → Space 3 :=
  Sum.elim (fun p => pole (primal s δ (P p))) (fun D => image s δ (V D))

def Strict (f : Node m → Space 3) :=
  (∀ p q, 0 < diff (f (.inl p)) (f (.inl q))) ∧
  (∀ p D, if blocks D p then diff (f (.inl p)) (f (.inr D)) < 0
    else 0 < diff (f (.inl p)) (f (.inr D))) ∧
  (∀ D p, diff (f (.inr D)) (f (.inl p)) < 0) ∧
  (∀ D F, sign D ≠ sign F → diff (f (.inr D)) (f (.inr F)) < 0)

theorem direct_sign (h : Layout P V) (u : Narrow s V) (k : 0 < δ) (p : Particle m) (D : Disk m)
    (t : 0 < (V D).A - δ*(V D).E) :
    if blocks D p then diff (pole (primal s δ (P p))) (image s δ (V D)) < 0
    else 0 < diff (pole (primal s δ (P p))) (image s δ (V D)) := by
  have g := primal_ne s k.le (P p)
  rw [polarity _ _ g,direct u.pos t]
  have e := h.cover D p
  have l := sq_pos_of_pos (norm_pos_iff.mpr g)
  split
  next a =>
    rw [ite_eq_left a] at e
    exact div_neg_of_neg_of_pos (div_neg_of_neg_of_pos (mul_neg_of_pos_of_neg k e) t) l
  next a =>
    rw [ite_eq_right a] at e
    exact div_pos (div_pos (mul_pos k e) t) l

theorem strict (m : ℕ) : ∃ f : Node m → Space 3, Strict f := by
  obtain ⟨P,V,h⟩ := layout m
  obtain ⟨s,u⟩ := h.narrow
  have l (D) := image_cont u.pos (h.pos D)
  have a : ∀ᶠ δ : ℝ in 𝓝 0, ∀ p q,0 < diff (pole (primal s δ (P p))) (pole (primal s δ (P q))) := by
    refine eventually_all.mpr fun p => eventually_all.mpr fun q =>
      continuousAt_const.eventually_lt (diff_cont (pole_cont _ _) (pole_cont _ _)) ?_
    rw [primal_zero,primal_zero]
    exact self_limit
  have b : ∀ᶠ δ : ℝ in 𝓝 0,∀ D,0 < (V D).A-δ*(V D).E := by
    apply eventually_all.mpr
    intro D
    apply continuousAt_const.eventually_lt (by fun_prop)
    simpa using h.pos D
  have c : ∀ᶠ δ : ℝ in 𝓝 0, ∀ D p, diff (image s δ (V D)) (pole (primal s δ (P p))) < 0 := by
    refine eventually_all.mpr fun D => eventually_all.mpr fun p =>
      (diff_cont (l D) (pole_cont _ _)).eventually_lt continuousAt_const ?_
    rw [primal_zero]
    exact back u.pos (h.pos _) (u.large D)
  have d : ∀ᶠ δ : ℝ in 𝓝 0,∀ D F,sign D ≠ sign F →
      diff (image s δ (V D)) (image s δ (V F)) < 0 := by
    apply eventually_all.mpr
    intro D
    apply eventually_all.mpr
    intro F
    by_cases k : sign D=sign F
    · simp [k]
    have z := opposite u.pos (h.pos _) (h.pos _) (u.opp D F k)
    exact ((diff_cont (l D) (l F)).eventually_lt continuousAt_const z).mono fun _ j _ => j
  obtain ⟨r,y,g,t,v,w⟩ := Hyp.positive_rational (a.and (b.and (c.and d)))
  exact ⟨embed P V s r,g,fun p D => direct_sign h u y p D (t D),v,w⟩

end
end EpsNets3D.Transversals.Cluster
