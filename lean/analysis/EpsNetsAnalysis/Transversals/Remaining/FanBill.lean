module

public import EpsNetsAnalysis.Transversals.Remaining.FanCapacity

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {K A : Finset (Fan I)} {d : Task I} {v : I} {x : Fan I}

def Task.budget (d : Task I) (K : Finset (Fan I)) (v : I) :=
  d.r v + if v ∈ K.image Prod.fst then 1 else 0

theorem Task.extensions (h : d.legal K) (v : I) :
    d.extend v (incident (arms K) v) (d.budget K v) := by
  rw [arms_inc,budget]
  by_cases c : v ∈ K.image Prod.fst
  · rw [ite_eq_left c]
    obtain ⟨x,m,rfl⟩ := mem_image.mp c
    have f := h.1 x m
    rw [owns h m,show arms {x} = x.2 by simp [arms],f.2.2]
    exact ⟨x.2,f.1,inc_sub _ _,f.2.1⟩
  rw [ite_eq_right c,Nat.add_zero]
  rcases h.2 v with ⟨_,e⟩|⟨x,q,r⟩
  · exact e
  have z : x ∈ meeting sites K v := by rw [q]; simp
  exact (c (mem_image.mpr ⟨x,(mem_filter.mp z).1,r⟩)).elim

variable [Fintype I]

theorem Task.fan_cost (h : d.legal K) :
    d.serve (d.buy (arms K) (d.budget K)) ∧
    (d.buy (arms K) (d.budget K)).card + 4*K.card ≤ ∑ v, d.r v := by
  have sub : arms K ⊆ d.U := by
    intro e m
    obtain ⟨x,mx,r⟩ := mem_biUnion.mp m
    exact fan_edges (h.1 x mx) r
  have p := purchase sub (extensions h)
  have z : (∑ v, d.budget K v) = (∑ v, d.r v) + K.card := by
    unfold budget
    rw [sum_add_distrib,sum_boole,Nat.cast_id,filter_mem_eq_inter,univ_inter,
      card_image_of_injOn (distinct h)]
  have a := p.2
  rw [z,arm_count h] at a
  exact ⟨p.1,by omega⟩

def Task.pool (d : Task I) := univ.biUnion (fun v =>
  (menus (incident d.U v) 5).image (fun E => (v,E)))

theorem Task.pool_size (d : Task I) :
    d.pool.card ≤ Fintype.card I * (d.U.card+1)^5 := by
  rw [← card_univ]
  apply card_biUnion_le_card_mul
  intro v _
  exact card_image_le.trans ((menu_size _ _).trans
    (Nat.pow_le_pow_left (Nat.succ_le_succ (card_le_card (inc_sub _ _))) _))

theorem Task.in_pool (h : d.legal K) : K ⊆ d.pool := by
  intro x m
  have f := h.1 x m
  exact mem_biUnion.mpr ⟨x.1,mem_univ _,mem_image.mpr
    ⟨x.2,menu_spec.mpr ⟨f.1.1,f.2.1.le⟩,rfl⟩⟩

def Task.team (d : Task I) (n : ℕ) :=
  run d.pool (width 24 n) d.legal ∅ d.pool.card

def Task.filled (d : Task I) (n : ℕ) :=
  d.buy (arms (d.team n)) (d.budget (d.team n))

theorem Task.stars (f : d.four) (n : ℕ) (h : d.legal A) :
    d.serve (d.filled n) ∧ (d.filled n).card + 4*(d.team n).card ≤ ∑ v, d.r v ∧
    quality 24 n * (2*A.card) ≤ quality 24 n * (24*(d.team n).card) + (d.team n).card := by
  have s : Stable d.pool (width 24 n) d.legal (d.team n) :=
    termination _ _ d.nil_legal
  have j := fan_cost s.valid
  exact ⟨j.1,j.2,(families f).compare (n:=n) (by decide) s h (in_pool h)⟩

end
end EpsNets3D.Transversals.Stars
