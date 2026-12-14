module

public import EpsNetsAnalysis.Transversals.Fusion16.Copy

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}


variable [Fintype X] [Fintype U] [Fintype V] [LinearOrder V] {E : Join X U V}
  {P : V → Space d} {R S : X → X → Prop}

def purchased (E : Join X U V) (A : Finset (Link V u)) (v : U) :=
  univ.filter fun i => ∃ e ∈ A,goes e (fresh E v) (old E i)

variable {G : Finset (Link V u)}

omit [Fintype V] [Fintype U] in
theorem Copy.covers (h : Copy E P R S) (a : Cover (graph P u) G) (v : U) :
    Cover S (purchased E G v) := by
  intro j
  let y : Demand V := ⟨(fresh E v,old E j),excl E v j⟩
  obtain ⟨i,m,r⟩ := a y
  obtain ⟨w,e,q⟩ := graph_iff.mp r
  obtain ⟨x,rfl,b⟩ := h.forced v w j q
  exact ⟨x,mem_filter.mpr ⟨mem_univ _,i,m,e⟩,b⟩

omit [Fintype V] in
theorem unique_payment (E : Join X U V) (G : Finset (Link V u)) :
    ∑ v,(purchased E G v).card ≤ G.card := by
  let K := (v : U) × ↥(purchased E G v)
  have h (x : K) : ∃ i : ↥G,goes i.val (fresh E x.1) (old E x.2.val) := by
    obtain ⟨i,m,c⟩ := (mem_filter.mp x.2.property).2
    exact ⟨⟨i,m⟩,c⟩
  choose f g using h
  have a : Function.Injective f := by
    rintro ⟨v,x⟩ ⟨w,y⟩ e
    have t := g ⟨v,x⟩
    rw [e] at t
    obtain ⟨l,r⟩ := opposite t (g ⟨w,y⟩) (excl E v y.val)
    have q : v=w := fresh_inj E l
    subst w
    have s : x=y := Subtype.ext (old_inj E r)
    rw [s]
  simpa only [K,Fintype.card_sigma,Fintype.card_coe] using Fintype.card_le_of_injective f a

theorem Copy.global_lower (h : Copy E P R S) (p : Function.Injective P)
    (b : ∀ A,Cover S A → Z ≤ (A.card:ℝ)) (u : Bool) :
    Fintype.card U * Z ≤ opt (graph P u) := by
  obtain ⟨A,g,e⟩ := (solvable_graph p u).attains
  have q := sum_le_sum (s:=univ) (fun v _ => b _ (h.covers g v))
  rw [sum_const,card_univ,nsmul_eq_mul,←Nat.cast_sum] at q
  exact q.trans (Nat.cast_le.mpr ((unique_payment E A).trans_eq e))

end
end EpsNets3D.Transversals.Fusion16
