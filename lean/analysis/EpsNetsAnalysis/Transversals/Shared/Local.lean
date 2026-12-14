module

public import EpsNetsAnalysis.Transversals.Shared.Color
public import EpsNetsAnalysis.Transversals.Shared.Thin
public import EpsNetsAnalysis.Transversals.Shallow.Half

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def side (R : I → J → Prop) (j : J) :=
  (univ : Finset (Option I)).filter fun a => ∃ i, a = some i ∧ R i j

def agenda (R : I → J → Prop) (f : Ω → Finset I) (j : J) :=
  univ.filter fun x => ∃ i ∈ f x, R i j

def localTests (R : I → J → Prop) (row : J → V) (d : ℕ) :=
  ∀ v, ∃ B : Option I → Test d, ∀ j, row j = v → Strict B (side R j)

def linked (R : I → J → Prop) (row : J → V) (A : V → Finset I) :=
  ∀ i j, R i j → i ∈ A (row j)

def needed (row : J → V) (v : V) := univ.filter fun j => row j=v

def pickOne (U S : Finset I) : Option I :=
  if e : (U ∩ S).Nonempty then some e.choose else none

def Unique (U S : Finset I) := ∀ i ∈ S, i ∈ U → ∀ j ∈ S, j ∈ U → i=j

variable {j : J} {v : V} {f : Ω → Finset I} {P : Law Ω}

omit [Fintype I] in
theorem chosen_one {U S : Finset I} (e : Unique U S) (i : I) :
    pickOne U S = some i ↔ i ∈ S ∧ i ∈ U := by
  unfold pickOne
  split
  · rename_i g
    have h := mem_inter.mp g.choose_spec
    rw [Option.some.injEq]
    exact ⟨fun h₁ => h₁ ▸ ⟨h.2,h.1⟩,fun l => e _ h.2 h.1 _ l.1 l.2⟩
  rename_i g
  simp only [reduceCtorEq,false_iff]
  exact fun l => g ⟨i,mem_inter.mpr ⟨l.2,l.1⟩⟩

omit [Fintype J] [DecidableEq Ω] in
theorem view {U : Finset I} (e : ∀ x, Unique U (f x))
    (g : ∀ i, R i j → i ∈ U) :
    agenda R f j = panel (fun x => pickOne U (f x)) (side R j) := by
  ext x
  simp only [agenda,side,panel_in,mem_filter,mem_univ,true_and,chosen_one (e x)]
  exact ⟨by rintro ⟨i,l,q⟩;exact ⟨i,⟨l,g _ q⟩,q⟩,
    by rintro ⟨i,l,q⟩;exact ⟨i,l.1,q⟩⟩

omit [Fintype I] [Fintype J] [DecidableEq I] in
theorem bit_agenda (f : Ω → Finset I) (j : J) (x : Ω) :
    bit (agenda R f j) x = if ∃ i ∈ f x, R i j then 1 else 0 := by
  simp [bit,agenda]

omit [Fintype J] in
theorem indicator {U : Finset I} (e : ∀ x, Unique U (f x))
    (g : ∀ i, R i j → i ∈ U) (x : Ω) :
    bit (agenda R f j) x = ∑ i ∈ univ.filter (fun i => R i j),hit f i x := by
  rw [bit_agenda]
  split
  · rename_i l
    obtain ⟨i,m,b⟩ := l
    rw [sum_eq_single_of_mem i (mem_filter.mpr ⟨mem_univ _,b⟩)]
    · simp [hit,m]
    intro k hk n
    have w : k ∉ f x := fun v => n (e x k v (g _ (mem_filter.mp hk).2) i m (g _ b))
    simp [hit,w]
  rename_i l
  symm
  apply sum_eq_zero
  intro i m
  have w : i ∉ f x := fun v => l ⟨i,v,(mem_filter.mp m).2⟩
  simp [hit,w]

omit [Fintype V] [Fintype J] in
theorem heavy (h : MatchingLaw A w t P f) (a : Feasible R w) (b : 0 < t)
    (g : ∀ i, R i j → i ∈ A v) :
    1/t ≤ mass P (agenda R f j) := by
  have u (x) : Unique (A v) (f x) := h.matchings x v
  rw [div_le_iff₀ b,mul_comm,← bit_mass]
  have e : bit (agenda R f j) = fun x => ∑ i ∈ univ.filter (fun i => R i j), hit f i x :=
    funext (indicator u g)
  rw [e,Law.avg_sum P _ (hit f),mul_sum]
  simp_rw [h.marginal]
  exact a.hit j

end
end EpsNets3D.Transversals.Shared
