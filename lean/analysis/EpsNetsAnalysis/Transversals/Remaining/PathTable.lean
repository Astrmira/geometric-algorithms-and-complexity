module

public import EpsNetsAnalysis.Transversals.Progress.Table
public import EpsNetsAnalysis.Transversals.Remaining.Routes

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset PrefixGrid PrefixTable
noncomputable section
open scoped Classical

abbrev Label := Labels 4 3
abbrev Query := Queries 4 3

def row (x y z : D) : Row := ![x,y,z]
def address (h : Fin 5) (x y z : D) : Label := (h,row x y z)
def queryOf (x y z u v w s t : D) : Query := (![x,v,w,t], ![s,u,y,z])

def trace (q : Query) : Finset Label :=
  univ.filter fun i => Match i.1 (front 0 q.1) (back 0 q.2) (extend 0 i.2)

def Hits (S : Finset Label) : Prop :=
  ∀ q, 3 ≤ (trace q).card → ∃ i ∈ trace q, i ∈ S

def visited (x y z u v w : D) (h : Fin 5) : Label :=
  (h, ![row u y z,row x y z,row x y z,row x v z,row x v w] h)

def live (x y z u v w s t : D) : Fin 5 → Bool :=
  ![decide (s = 0),decide (u = x),decide (y = v),decide (w = z),decide (t = 0)]

private theorem all5 (P : Fin 5 → Prop) :
    (∀ i, P i) ↔ P 0 ∧ P 1 ∧ P 2 ∧ P 3 ∧ P 4 := by
  exact ⟨fun h => ⟨h 0,h 1,h 2,h 3,h 4⟩,by
    rintro ⟨h₀,h₁,h₂,h₃,h₄⟩ i
    fin_cases i <;> assumption⟩

private theorem all3 (P : D → Prop) :
    (∀ i, P i) ↔ P 0 ∧ P 1 ∧ P 2 := by
  exact ⟨fun h => ⟨h 0,h 1,h 2⟩,by
    rintro ⟨h₀,h₁,h₂⟩ i
    fin_cases i <;> assumption⟩

-- 每层至多一条命中，首尾两个数位各自只控制一个端点。
theorem path (x y z u v w s t : D) (h : Fin 5) (r : Row) :
    (h,r) ∈ trace (queryOf x y z u v w s t) ↔
      live x y z u v w s t h = true ∧ r = (visited x y z u v w h).2 := by
  have F : @front 3 4 0 ![x,v,w,t] = ![0,x,v,w,t] := by funext i; fin_cases i <;> rfl
  have G : @back 3 4 0 ![s,u,y,z] = ![s,u,y,z,0] := by funext i; fin_cases i <;> rfl
  have H : @extend 3 4 0 r = ![0,r 0,r 1,r 2,0] := by funext i; fin_cases i <;> rfl
  simp only [trace,mem_filter,mem_univ,true_and,queryOf,F,G,H,Match,funext_iff,all3]
  rw [all5,all5]
  fin_cases h <;> norm_num [live,visited,row,Fin.le_def] <;> grind

theorem images (x y z u v w s t : D) :
    trace (queryOf x y z u v w s t) =
      (univ.filter fun h => live x y z u v w s t h = true).image (visited x y z u v w) := by
  ext ⟨h,r⟩
  rw [path,mem_image]
  constructor
  · rintro ⟨a,b⟩
    exact ⟨h,mem_filter.mpr ⟨mem_univ _,a⟩,Prod.ext rfl b.symm⟩
  · rintro ⟨j,hj,eq⟩
    have same : j = h := congrArg Prod.fst eq
    subst j
    exact ⟨(mem_filter.mp hj).2, (congrArg Prod.snd eq).symm⟩

theorem count (x y z u v w s t : D) :
    (trace (queryOf x y z u v w s t)).card =
      step s 0 + step u x + step y v + step w z + step t 0 := by
  rw [images,card_image_of_injective _ (fun _ _ eq => congrArg Prod.fst eq),
    card_filter,Fin.sum_univ_five]
  simp [live,step]

theorem every_query (q : Query) :
    ∃ x y z u v w s t, q = queryOf x y z u v w s t := by
  refine ⟨q.1 0,q.2 2,q.2 3,q.2 1,q.1 1,q.1 2,q.2 0,q.1 3,Prod.ext ?_ ?_⟩ <;>
    funext i <;> fin_cases i <;> rfl

end
end EpsNets3D.Transversals.Ternary
