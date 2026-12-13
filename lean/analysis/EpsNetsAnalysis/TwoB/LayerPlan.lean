module

public import EpsNetsAnalysis.TwoB.OrderRepair

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V Y : Type} [Fintype X] {I S : Finset V} {U B : V → X → Prop}
  {g : V → Y} {z : Y → X → ℝ} {t D Γ A r i : ℕ}

def Sparse (U : V → X → Prop) (S : Finset V) (k Γ : ℕ) :=
  ∀ v ∈ S, ∀ w ∈ S, v ≠ w → Γ*(col U v ∩ col U w).card < k

structure Layer (U B : V → X → Prop) (I : Finset V)
    (g : V → Y) (z : Y → X → ℝ) (t Γ A : ℕ) : Prop where
  strip : ∀ y, Strip U B (group I g y) (z y) t
  pop : ∀ S ⊆ I, Sparse U S (128*t) Γ → Large U S (128*t) A →
      32*population U S g ≤ A*Fintype.card X

def marks (B : V → X → Prop) (g : V → Y) (z : Y → X → ℝ) (t : ℕ) (v : V) :=
  coreRows B (z (g v)) t v

theorem Layer.blocked (s : Layer U B I g z t Γ A)
    (hk : 0 < t) (nr : Fintype.card X ≤ r*(128*t)) (rank : 4*A*r+1 ≤ ack i 3)
    (sub : S ⊆ I) (sparse : Sparse U S (128*t) Γ)
    (small : ∀ v ∈ S, ∀ w ∈ S, v ≠ w → g v = g w →
      D*(col (marks B g z t) v ∩ col (marks B g z t) w).card < 128*t)
    (h : Large U S (128*t) A) :
    Marked U (marks B g z t) S g z (128*t) A D (52*(i+1)) := by
  have good {v} (p : v ∈ S) : v ∈ group I g (g v) := group_in.mpr ⟨sub p,rfl⟩
  refine ⟨?_,?_,s.pop _ sub sparse h,small,?_,?_⟩
  · intro v p x q
    exact (s.strip _).sub v (good p) x (core_mem q)
  · exact fun v p => (s.strip _).core_mass (good p)
  · intro y x x' e _ _
    rw [(s.strip y).inj e]
  · intro y
    have sz : S.card ≤ 2*A*r := by
      apply le_of_mul_le_mul_right _ (show 0 < 128*t by omega)
      rw [mul_assoc]
      exact h.hi.trans (Nat.mul_le_mul_left _ nr)
    have c : (group S g y).card ≤ S.card := card_filter_le _ _
    apply DS.NoFive.cap _ (by linarith only [sz,c,rank] : 2*(group S g y).card+1 ≤ ack i 3)
    intro v hv w hw d a b c e f l m n o p q u j k
    obtain ⟨sv,ev⟩ := group_in.mp hv
    obtain ⟨sw,ew⟩ := group_in.mp hw
    apply (s.strip y).five v (group_in.mpr ⟨sub sv,ev⟩) w (group_in.mpr ⟨sub sw,ew⟩)
      d a b c e f l m n o
    · exact ⟨core_mem p.1,p.2⟩
    · exact ⟨core_mem q.1,q.2⟩
    · exact ⟨core_mem u.1,u.2⟩
    · exact ⟨core_mem j.1,j.2⟩
    · exact ⟨core_mem k.1,k.2⟩

variable [Fintype V]

theorem Layer.guards (s : Layer U B I g z t Γ A) (band : Band U I (128*t))
    (wide : 128 ≤ Γ) (gr : SampleBound.Growth U 8) (d : 0 < D) :
    ∃ F : V → Finset X, (∀ v ∈ I, Meets U v (F v)) ∧
      (∀ v ∈ I, (F v).card ≤ repairCost (vcBudget Γ)*D) ∧
      (∀ v ∈ I, ∀ w ∈ I, 128*t ≤ Γ*(col U v ∩ col U w).card → Meets U w (F v)) ∧
      (∀ v ∈ I, ∀ w ∈ I, g v = g w →
        128*t ≤ D*(col (marks B g z t) v ∩ col (marks B g z t) w).card → Meets U w (F v)) := by
  have ht := band.pos
  obtain ⟨G,hG⟩ := bigGuards (gr.weaken (by decide)) band (by omega : 0 < Γ)
  have near (y) : Near U G (group I g y) t (vcBudget Γ) := by
    refine ⟨fun v p => (hG _ (group_in.mp p).1).1,?_⟩
    intro v p w _ e
    exact (hG _ (group_in.mp p).1).2.2 _ (Nat.mul_le_mul wide e)
  have aux (v) : ∃ T, v ∈ I → G v ⊆ T ∧ T.card ≤ repairCost (vcBudget Γ) * D ∧
      ∀ w ∈ I, g v = g w →
        128*t ≤ D*(col (marks B g z t) v ∩ col (marks B g z t) w).card → Meets U w T := by
    by_cases a : v ∈ I
    · obtain ⟨T,b,c,f⟩ := (s.strip (g v)).repair (by omega) (group_in.mpr ⟨a,rfl⟩)
        (band.hi _ a).le gr (near _) d
      refine ⟨T,fun _ => ⟨b,c,?_⟩⟩
      intro w p r q
      apply f w (group_in.mpr ⟨p,r.symm⟩)
      have key : marks B g z t w = coreRows B (z (g v)) t w := by unfold marks; rw [r]
      rw [show col (marks B g z t) w = col (coreRows B (z (g v)) t) w by
        unfold col; rw [key]] at q
      exact q
    · exact ⟨∅,fun e => (a e).elim⟩
  choose F f using aux
  exact ⟨F,fun v p => meets_in (f v p).1 (hG v p).2.1,fun v p => (f v p).2.1,
    fun v p w _ e => meets_in (f v p).1 ((hG v p).2.2 _ e),
    fun v p => (f v p).2.2⟩

def cost (Γ A i : ℕ) := repairCost (vcBudget Γ) * cutoff A (52*(i+1))

theorem Layer.plan (s : Layer U B I g z t Γ A) (band : Band U I (128*t))
    (wide : 128 ≤ Γ) (a : 1 ≤ A)
    (nr : Fintype.card X ≤ r*(128*t)) (rank : 4*A*r+1 ≤ ack i 3)
    (gr : SampleBound.Growth U 8) :
    ∃ F, Plan U U I F (128*t) A (cost Γ A i) := by
  obtain ⟨F,u,v,w,l⟩ := s.guards band wide gr (cutoff_pos A (52*(i+1)))
  refine ⟨F,u,v,?_⟩
  intro S sub sep h
  have sparse := apart_small sep (fun x hx y hy => w x (sub hx) y (sub hy))
  have ht := band.pos
  apply Marked.impossible (K := 52*(i+1)) (M := marks B g z t) (g := g) (z := z) _ band.ne a h
  apply s.blocked (by omega) nr rank sub sparse _ h
  intro x hx y hy n e
  by_contra! f
  exact (sep x hx y hy n).elim (fun p => p (l x (sub hx) y (sub hy) e f))
    (fun p => p (l y (sub hy) x (sub hx) e.symm (by rwa [inter_comm])))

variable {P : Type} {C : V → P → Prop}

def Decomposition (C : V → P → Prop) (I : Finset V) (Γ A : ℕ) : Prop :=
  ∀ (X : Type) [Fintype X] (p : X → P) (J : Finset V), J ⊆ I →
    ∀ t, Band (liftRows p C) J (128*t) →
    ∃ (Y : Type) (g : V → Y) (z : Y → X → ℝ) (B : V → X → Prop),
      Layer (liftRows p C) B J g z t Γ A

theorem Decomposition.strategy (h : Decomposition C I Γ A) (gr : SampleBound.Growth C 8)
    (wide : 128 ≤ Γ) (a : 1 ≤ A) (rank : 4*A*r+1 ≤ ack i 3) :
    Strategy C C I r A (cost Γ A i) := by
  intro X _ p J ji k nr band
  obtain ⟨t,rfl⟩ := band.mult
  obtain ⟨Y,g,z,B,s⟩ := h X p J ji t band
  obtain ⟨F,f⟩ := s.plan band wide a nr rank (growth_copies gr p)
  let G v := (F v).image p
  have hit (v w : V) (u : Meets (liftRows p C) v (F w)) : Meets C v (G w) :=
    project_hit p (fun _ => id) u
  refine ⟨G,fun v b => hit _ _ (f.self v b),fun v b => card_image_le.trans (f.size v b),?_⟩
  intro S sub sep
  apply f.stop S sub
  intro v hv w hw n
  exact (sep v hv w hw n).imp (mt (hit w v)) (mt (hit v w))

end
end EpsNets3D.TwoB.Upper
